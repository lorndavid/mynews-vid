import { spawn } from "node:child_process";
import { rmSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const wsRequire = createRequire(path.resolve("frontend/package.json"));
const WebSocket = wsRequire("ws");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  spawn("taskkill", ["//F", "//IM", "chrome.exe"], { stdio: "ignore" });
  await sleep(800);
  try { rmSync(path.resolve("tmp-check/chrome-img"), { recursive: true, force: true }); } catch {}
  spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [
    "--remote-debugging-port=9231",
    "--user-data-dir=" + path.resolve("tmp-check/chrome-img"),
    "--headless=new", "--disable-gpu", "--no-first-run", "about:blank",
  ], { stdio: "ignore" });
  await sleep(3000);
  const tabs = await (await fetch("http://127.0.0.1:9231/json")).json();
  const page = tabs.find((t) => t.type === "page" && !t.url.startsWith("chrome-extension://")) ?? tabs.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.on("open", r));
  let id = 0;
  const pending = new Map();
  ws.on("message", (raw) => {
    const m = JSON.parse(raw.toString());
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  });
  const send = (method, params = {}) => new Promise((res) => {
    const mid = ++id;
    pending.set(mid, res);
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  const evalJs = async (expr) => {
    const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
    return r.result?.result?.value;
  };

  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await send("Page.navigate", { url: "http://localhost:3000/en/article/khmer-banks-digital-payments-record" });
  await sleep(6000);
  await evalJs("window.scrollTo(0, document.body.scrollHeight)");
  await sleep(4000);
  await evalJs("window.scrollTo(0, 0)");
  await sleep(2500);
  const imgs = await evalJs(`Array.from(document.images).map(function (i) {
    return { src: (i.currentSrc || i.src).slice(0, 70), complete: i.complete, w: i.naturalWidth };
  })`);
  console.log(JSON.stringify(imgs, null, 1));
  ws.close();
  spawn("taskkill", ["//F", "//IM", "chrome.exe"], { stdio: "ignore" });
  process.exit(0);
}
main().catch((e) => { console.error(e.message); process.exit(1); });
