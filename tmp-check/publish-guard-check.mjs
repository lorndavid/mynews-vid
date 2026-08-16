/* Verify publish/schedule button guards in the article editor.
 * 1. Published article  → Publish now + Schedule must be DISABLED
 * 2. Fresh draft        → Publish now + Schedule must be ENABLED
 * 3. Schedule dialog    → past time disables confirm + shows hint; future time enables it
 * 4. No console errors  */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const wsExports = require(path.resolve(__dirname, "node_modules/ws"));
const WebSocket = wsExports.WebSocket ?? wsExports.default ?? wsExports;

const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9391;
const PROFILE = path.resolve(__dirname, "chrome-guard-check").replace(/\\/g, "/");
const ADMIN = "http://localhost:3001";
const EMAIL = "admin@example.local";
const PASSWORD = "change-me-now";
const PUBLISHED_ID = "6a81fa782579d0a63bc7250d";

let passed = 0, failed = 0;
const errors = [];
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
const waitFor = async (expr, timeout = 8000) => {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try { if (await evalJs(expr)) return; } catch {}
    await sleep(200);
  }
  throw new Error(`Timed out waiting for: ${expr}`);
};
const click = async (selector) => { await evalJs(`document.querySelector(${JSON.stringify(selector)})?.click(); true`); };

await send("Runtime.enable");
await send("Page.enable");

/* 1. Login */
await send("Page.navigate", { url: `${ADMIN}/login` });
await waitFor(`!!(document.querySelector('input[type="email"]') || document.querySelector('input[name="email"]') || document.querySelector('input[placeholder*="mail" i]'))`);
await evalJs(`
  (() => {
    const inputs = [...document.querySelectorAll('input')];
    const email = inputs.find((i) => i.type === 'email' || (i.type === 'text' && /mail/i.test(i.placeholder))) || inputs[0];
    const pw = inputs.find((i) => i.type === 'password') || inputs[1];
    const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    set.call(email, ${JSON.stringify(EMAIL)});
    email.dispatchEvent(new Event('input', { bubbles: true }));
    set.call(pw, ${JSON.stringify(PASSWORD)});
    pw.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  })()
`);
await sleep(400);
await evalJs(`[...document.querySelectorAll('button')].find((b) => /sign in|login|log in/i.test(b.textContent))?.click(); true`);
await waitFor(`location.pathname !== '/login'`, 10000);
check("Login → dashboard", true, `path=${await evalJs("location.pathname")}`);

/* 2. Published article editor → buttons disabled */
await send("Page.navigate", { url: `${ADMIN}/articles/${PUBLISHED_ID}` });
await waitFor(`document.body.textContent.includes('Publish now')`, 10000);
await sleep(800);
const pubBtn = await evalJs(`(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim().startsWith('Publish now'));
  return b ? { disabled: b.disabled, text: b.textContent.trim() } : null;
})()`);
check("Published article: Publish now button exists", !!pubBtn, JSON.stringify(pubBtn));
check("Published article: Publish now is DISABLED", pubBtn?.disabled === true);
const schedBtn = await evalJs(`(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Schedule');
  return b ? { disabled: b.disabled, text: b.textContent.trim() } : null;
})()`);
check("Published article: Schedule is DISABLED", schedBtn?.disabled === true, JSON.stringify(schedBtn));
const unpub = await evalJs(`[...document.querySelectorAll('button')].some((x) => x.textContent.trim() === 'Unpublish')`);
check("Published article: Unpublish shown", unpub === true);

/* 3. Create a fresh draft via API (from page context, cookies included) */
const draftId = await evalJs(`
  (async () => {
    const res = await fetch('http://localhost:4000/api/v1/admin/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ title: { en: 'Guard test draft ' + Date.now(), km: '' }, excerpt: { en: '', km: '' }, content: [], type: 'news', category: 'cambodia', status: 'draft' }),
    });
    const j = await res.json();
    return j.data ? j.data.id : null;
  })()
`);
check("Created fresh draft via API", !!draftId, `id=${draftId}`);

await send("Page.navigate", { url: `${ADMIN}/articles/${draftId}` });
await waitFor(`document.body.textContent.includes('Publish now')`, 10000);
await sleep(800);
const draftPub = await evalJs(`(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim().startsWith('Publish now'));
  return b ? b.disabled : null;
})()`);
check("Draft: Publish now is ENABLED", draftPub === false, `disabled=${draftPub}`);
const draftSched = await evalJs(`(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Schedule');
  return b ? b.disabled : null;
})()`);
check("Draft: Schedule is ENABLED", draftSched === false, `disabled=${draftSched}`);

/* 4. Schedule dialog: past time → disabled + hint; future time → enabled */
await evalJs(`[...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Schedule')?.click(); true`);
await waitFor(`!!document.querySelector('input[type="datetime-local"]')`, 5000);
const past = new Date(Date.now() - 3600_000);
const pad = (n) => String(n).padStart(2, "0");
await evalJs(`
  (() => {
    const inp = document.querySelector('input[type="datetime-local"]');
    const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    set.call(inp, ${JSON.stringify(`${past.getFullYear()}-${pad(past.getMonth() + 1)}-${pad(past.getDate())}T${pad(past.getHours())}:${pad(past.getMinutes())}`)});
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  })()
`);
await sleep(400);
const pastState = await evalJs(`(() => {
  const confirm = [...document.querySelectorAll('button')].filter((b) => b.textContent.trim() === 'Schedule').at(-1);
  return { confirmDisabled: confirm ? confirm.disabled : null, hint: document.body.textContent.includes('Choose a time in the future') };
})()`);
check("Past time: Schedule confirm DISABLED", pastState.confirmDisabled === true, JSON.stringify(pastState));
check("Past time: 'Choose a time in the future' hint shown", pastState.hint === true);

const future = new Date(Date.now() + 3600_000 * 5);
await evalJs(`
  (() => {
    const inp = document.querySelector('input[type="datetime-local"]');
    const set = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    set.call(inp, ${JSON.stringify(`${future.getFullYear()}-${pad(future.getMonth() + 1)}-${pad(future.getDate())}T${pad(future.getHours())}:${pad(future.getMinutes())}`)});
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  })()
`);
await sleep(400);
const futureState = await evalJs(`(() => {
  const confirm = [...document.querySelectorAll('button')].filter((b) => b.textContent.trim() === 'Schedule').at(-1);
  return confirm ? confirm.disabled : null;
})()`);
check("Future time: Schedule confirm ENABLED", futureState === false, `disabled=${futureState}`);

/* Cleanup: archive the guard-test draft so it doesn't clutter the list */
await evalJs(`fetch('http://localhost:4000/api/v1/admin/articles/${draftId}/archive', { method: 'POST', credentials: 'include' }).then((r) => r.status); true`);

const realErrors = consoleErrors.filter((e) => !/Grammarly|chrome-extension|ERR_FILE_NOT_FOUND/.test(e));
check("No console errors", realErrors.length === 0, JSON.stringify(realErrors.slice(0, 3)));

console.log(`\n${passed} passed, ${failed} failed`);
ws.close();
chrome.kill();
process.exit(failed ? 1 : 0);
