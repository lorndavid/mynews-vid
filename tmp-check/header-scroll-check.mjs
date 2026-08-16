/* Verify the redesigned header:
 * 1. Top utility bar visible at page top, collapses on scroll down, main nav stays
 * 2. Desktop nav links are bolder/bigger (font-bold, 0.9375rem)
 * 3. Mobile (390px): no horizontal overflow, clean bar, no errors
 * 4. Zero console errors on both */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const wsExports = require(path.resolve(__dirname, "node_modules/ws"));
const WebSocket = wsExports.WebSocket ?? wsExports.default ?? wsExports;

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9393;
const PROFILE = path.resolve(__dirname, "chrome-header-check").replace(/\\/g, "/");
const SHOTS = path.resolve(__dirname, "shots");
fs.mkdirSync(SHOTS, { recursive: true });

let passed = 0, failed = 0;
const check = (name, cond, extra = "") => {
  if (cond) { passed++; console.log(`  \u2713 ${name}`); }
  else { failed++; console.log(`  \u2717 ${name} ${extra}`); }
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

fs.rmSync(PROFILE, { recursive: true, force: true });
const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--disable-extensions", "--window-size=1440,1000", "--force-device-scale-factor=1",
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, "about:blank",
], { stdio: "ignore" });

async function waitForDebugPort() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok) return; } catch {}
    await sleep(500);
  }
  throw new Error("Chrome debug port never came up");
}
await waitForDebugPort();

const tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
const tab = tabs.find((t) => t.type === "page") ?? tabs[0];
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => ws.on("open", r));

let id = 0;
const pending = new Map();
const consoleErrors = [];
ws.on("message", (raw) => {
  const msg = JSON.parse(raw.toString());
  if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
    consoleErrors.push(msg.params.args?.map((a) => a.value ?? a.description ?? "").join(" "));
  }
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
});
const send = (method, params = {}) => new Promise((resolve) => {
  const mid = ++id;
  pending.set(mid, resolve);
  ws.send(JSON.stringify({ id: mid, method, params }));
});
const evalJs = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.text);
  return r.result?.result?.value;
};
const waitFor = async (expr, timeout = 10000) => {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try { if (await evalJs(expr)) return; } catch {}
    await sleep(200);
  }
  throw new Error(`Timed out waiting for: ${expr}`);
};

await send("Runtime.enable");
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });

/* 1. Desktop — initial state */
await send("Page.navigate", { url: "http://localhost:3000/en" });
await waitFor(`document.body.innerText.includes('SOVANN')`);
await sleep(1500);

const topVisible = await evalJs(`(() => {
  const clock = document.body.innerText.includes('អាទិត្យ') || document.body.innerText.includes('Sunday') || document.body.innerText.includes('Monday');
  const el = [...document.querySelectorAll('button, a')].find((x) => /theme|dark|light/i.test(x.getAttribute('aria-label') || '') || x.textContent.includes('ខ្មែរ') || x.textContent.includes('EN'));
  return clock;
})()`);
check("Desktop: date/time visible in top bar", topVisible === true);

const navStyle = await evalJs(`(() => {
  const nav = document.querySelector('nav[aria-label="Primary"]');
  if (!nav) return null;
  const link = [...nav.querySelectorAll('a, button')][0];
  if (!link) return null;
  const cs = getComputedStyle(link);
  return { weight: cs.fontWeight, size: cs.fontSize, px: cs.paddingLeft };
})()`);
check("Desktop: nav link font-weight bold", navStyle?.weight === "700", JSON.stringify(navStyle));
check("Desktop: nav link size >= 0.9375rem (15px)", parseFloat(navStyle?.size) >= 14.9, JSON.stringify(navStyle));
check("Desktop: nav link horizontal padding >= 12px", parseFloat(navStyle?.px) >= 11.9, JSON.stringify(navStyle));

const mainRowH = await evalJs(`(() => {
  const row = [...document.querySelectorAll('header > div')].at(-1);
  return row ? row.getBoundingClientRect().height : null;
})()`);
check("Desktop: main nav row height >= 64px", (mainRowH ?? 0) >= 63.5, `h=${mainRowH}`);

/* Scroll down → top bar collapses, main nav stays */
await evalJs(`window.scrollTo(0, 400); true`);
await sleep(700);
const afterScroll = await evalJs(`(() => {
  const header = document.querySelector('header');
  const first = header.firstElementChild;
  const last = header.lastElementChild;
  const headerTop = header.getBoundingClientRect().top;
  const lastTop = last.getBoundingClientRect().top;
  return {
    firstH: first.getBoundingClientRect().height,
    lastTop: Math.round(lastTop),
    headerTop: Math.round(headerTop),
    lastVisible: lastTop >= -2 && lastTop < 100,
    navVisible: !!document.querySelector('nav[aria-label="Primary"]') && document.querySelector('nav[aria-label="Primary"]').getBoundingClientRect().height > 0,
  };
})()`);
check("Desktop: top bar collapsed after scroll", afterScroll.firstH < 5, JSON.stringify(afterScroll));
check("Desktop: main nav row still pinned at top", afterScroll.lastTop === 0 && afterScroll.lastVisible === true, JSON.stringify(afterScroll));
check("Desktop: nav links still visible after scroll", afterScroll.navVisible === true);

await evalJs(`window.scrollTo(0, 0); true`);
await sleep(700);
const backTop = await evalJs(`document.querySelector('header').firstElementChild.getBoundingClientRect().height`);
check("Desktop: top bar returns on scroll up", backTop > 30, `h=${backTop}`);

/* Screenshot desktop */
await send("Page.captureScreenshot", { format: "png" }).then((r) => fs.writeFileSync(path.join(SHOTS, "header-redesign-desktop.png"), Buffer.from(r.result.data, "base64")));

/* 2. Mobile 390px */
await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send("Page.navigate", { url: "http://localhost:3000/en" });
await waitFor(`document.body.innerText.includes('SOVANN')`);
await sleep(1500);

const overflow = await evalJs(`document.documentElement.scrollWidth > document.documentElement.clientWidth`);
check("Mobile: no horizontal overflow", overflow === false, `scrollW=${await evalJs("document.documentElement.scrollWidth")} clientW=${await evalJs("document.documentElement.clientWidth")}`);

const mobileBar = await evalJs(`(() => {
  const hasMenu = !!document.querySelector('button[aria-label*="menu" i], button[aria-label*="Menu"]');
  const hasSearch = !!document.querySelector('button[aria-label*="search" i], button[aria-label*="Search"]');
  const logo = document.body.innerText.includes('SOVANN');
  return { hasMenu, hasSearch, logo };
})()`);
check("Mobile: hamburger menu present", mobileBar.hasMenu === true, JSON.stringify(mobileBar));
check("Mobile: search button present", mobileBar.hasSearch === true, JSON.stringify(mobileBar));
check("Mobile: logo present", mobileBar.logo === true);

await evalJs(`window.scrollTo(0, 300); true`);
await sleep(700);
const mAfter = await evalJs(`(() => {
  const header = document.querySelector('header');
  const firstH = header.firstElementChild.getBoundingClientRect().height;
  const lastTop = Math.round(header.lastElementChild.getBoundingClientRect().top);
  return { firstH, lastTop };
})()`);
check("Mobile: top bar collapsed after scroll", mAfter.firstH < 5, JSON.stringify(mAfter));
check("Mobile: main nav stays pinned", mAfter.lastTop === 0, JSON.stringify(mAfter));

/* Screenshot mobile after scroll */
await send("Page.captureScreenshot", { format: "png" }).then((r) => fs.writeFileSync(path.join(SHOTS, "header-redesign-mobile.png"), Buffer.from(r.result.data, "base64")));

/* 3. Console errors (ignore Grammarly extension noise) */
await sleep(1000);
const realErrors = consoleErrors.filter((e) => !/Grammarly|chrome-extension|ERR_FILE_NOT_FOUND|favicon/.test(e));
check("Zero console errors (desktop + mobile)", realErrors.length === 0, JSON.stringify(realErrors.slice(0, 3)));

console.log(`\n${passed} passed, ${failed} failed`);
ws.close();
chrome.kill();
process.exit(failed ? 1 : 0);
