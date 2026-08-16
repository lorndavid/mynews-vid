import { spawn } from "node:child_process";
import { rmSync, mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const wsRequire = createRequire(path.resolve("frontend/package.json"));
const WebSocket = wsRequire("ws");
const chromePath = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const debugPort = 9230;
const profile = path.resolve("tmp-check/chrome-page-shots");
const SHOTS = path.resolve("tmp-check/shots");
mkdirSync(SHOTS, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function cleanup() {
  spawn("taskkill", ["//F", "//IM", "chrome.exe"], { stdio: "ignore" });
}

let proc;
async function main() {
  cleanup();
  await sleep(800);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
  proc = spawn(chromePath, [
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profile}`,
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    "--hide-scrollbars", "about:blank",
  ], { stdio: "ignore" });

  // wait for debug port
  for (let i = 0; i < 40; i++) {
    try { const r = await fetch(`http://127.0.0.1:${debugPort}/json/version`); if (r.ok) break; } catch {}
    await sleep(300);
  }

  const tabs = await (await fetch(`http://127.0.0.1:${debugPort}/json`)).json();
  const page = tabs.find((t) => t.type === "page" && !t.url.startsWith("chrome-extension://")) ?? tabs.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.on("open", r));

  let id = 0;
  const pending = new Map();
  const consoleErrors = [];
  ws.on("message", (raw) => {
    const msg = JSON.parse(raw.toString());
    if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
      consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description ?? "").join(" "));
    }
    if (msg.method === "Runtime.exceptionThrown") {
      consoleErrors.push("EXC: " + (msg.params.exceptionDetails?.exception?.description ?? ""));
    }
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  });

  const send = (method, params = {}) => new Promise((resolve) => {
    const mid = ++id;
    pending.set(mid, resolve);
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  const evalJs = async (expr) => {
    const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails.text);
    return r.result?.result?.value;
  };

  async function setViewport(width, height, mobile = false) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
    await sleep(600);
  }

  const pages = [
    { name: "article", url: "http://localhost:3000/en/article/khmer-banks-digital-payments-record" },
    { name: "category", url: "http://localhost:3000/en/cambodia" },
    { name: "authors", url: "http://localhost:3000/en/authors" },
  ];

  const report = {};
  for (const p of pages) {
    // Desktop
    await setViewport(1440, 900, false);
    await send("Page.navigate", { url: p.url });
    await sleep(5000);
    const shotDesk = path.join(SHOTS, `${p.name}-desktop.png`);
    const shotRes = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(shotDesk, Buffer.from(shotRes.result.data, "base64"));

    // Mobile
    await setViewport(390, 844, true);
    await send("Page.navigate", { url: p.url });
    await sleep(5000);
    const shotMob = path.join(SHOTS, `${p.name}-mobile.png`);
    const shotResM = await send("Page.captureScreenshot", { format: "png" });
    writeFileSync(shotMob, Buffer.from(shotResM.result.data, "base64"));

    // Audit mobile layout
    const audit = await evalJs(`(() => {
      const sw = document.documentElement.scrollWidth;
      const vw = window.innerWidth;
      const overflow = sw > vw + 1;
      const offenders = [];
      if (overflow) {
        document.querySelectorAll("*").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.right > vw + 2 || r.left < -2) {
            const cls = typeof el.className === "string" ? el.className.slice(0, 60) : "";
            offenders.push(el.tagName + (el.id ? "#" + el.id : "") + "." + cls + " r=" + Math.round(r.right));
          }
        });
      }
      const imgs = [...document.images].map((i) => ({ w: i.naturalWidth, h: i.naturalHeight, broken: i.naturalWidth === 0 }));
      return {
        vw, scrollW: sw, overflow, offenders: offenders.slice(0, 6),
        imgsTotal: imgs.length, imgsBroken: imgs.filter((i) => i.broken).length,
        h1: document.querySelector("h1")?.innerText?.slice(0, 60) ?? "",
      };
    })()`);
    report[p.name] = audit;
    console.log(`\n=== ${p.name} (mobile 390) ===`);
    console.log(JSON.stringify(audit, null, 1));
  }

  console.log("\nConsole errors:", consoleErrors.length);
  if (consoleErrors.length) console.log(consoleErrors.slice(0, 5).join("\n"));
  console.log("Screenshots in", SHOTS);

  ws.close();
  cleanup();
  process.exit(0);
}

main().catch((e) => { console.error(e); cleanup(); process.exit(1); });
