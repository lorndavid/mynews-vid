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
  try { rmSync(path.resolve("tmp-check/chrome-layout"), { recursive: true, force: true }); } catch {}
  spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", [
    "--remote-debugging-port=9233",
    "--user-data-dir=" + path.resolve("tmp-check/chrome-layout"),
    "--headless=new", "--disable-gpu", "--no-first-run", "about:blank",
  ], { stdio: "ignore" });
  await sleep(3000);
  const tabs = await (await fetch("http://127.0.0.1:9233/json")).json();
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

  const pages = [
    { name: "article", url: "http://localhost:3000/en/article/khmer-banks-digital-payments-record" },
    { name: "category", url: "http://localhost:3000/en/cambodia" },
    { name: "authors", url: "http://localhost:3000/en/authors" },
  ];

  for (const p of pages) {
    await send("Page.navigate", { url: p.url });
    await sleep(5500);
    const a = await evalJs(`(function () {
      const vw = window.innerWidth;
      const out = { vw };
      // Find grids that should collapse to 1 col on mobile: elements with sm:grid-cols-2 / lg:grid-cols-3
      const gridEls = Array.from(document.querySelectorAll("[class*='grid-cols-'], [class*='grid gap-']")).filter((g) => g.children.length > 1);
      const cols = gridEls.map((g) => {
        const r = g.getBoundingClientRect();
        const children = Array.from(g.children).filter((c) => c.getBoundingClientRect().width > 20);
        const w = children.map((c) => Math.round(c.getBoundingClientRect().width));
        return { tag: g.tagName, cls: (typeof g.className === "string" ? g.className : "").split(" ").filter((c) => c.includes("grid")).join(" "), childW: w.slice(0, 4), n: children.length };
      }).filter((g) => g.childW.length > 1 && g.childW[0] > 0);
      out.grids = cols.slice(0, 8);
      // Touch targets < 40px
      out.smallTargets = Array.from(document.querySelectorAll("a, button")).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.height < 32 || r.width < 32) && !el.closest("header");
      }).slice(0, 5).map((el) => ({ tag: el.tagName, txt: (el.innerText || "").slice(0, 20), w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) }));
      // Gaps between consecutive content blocks (look for > 64px)
      const mainKids = Array.from(document.querySelector("main")?.children ?? []);
      out.mainSections = mainKids.length;
      // Large vertical gaps inside main
      const bigGaps = [];
      const all = Array.from(document.querySelectorAll("main section, main article, main header, main form"));
      for (let i = 1; i < all.length; i++) {
        const a = all[i - 1].getBoundingClientRect();
        const b = all[i].getBoundingClientRect();
        if (b.top > a.bottom && b.top - a.bottom > 80) {
          bigGaps.push({ gap: Math.round(b.top - a.bottom), between: (all[i - 1].getAttribute("aria-label") || all[i - 1].tagName) + " -> " + (all[i].getAttribute("aria-label") || all[i].tagName) });
        }
      }
      out.bigGaps = bigGaps.slice(0, 6);
      return out;
    })()`);
    console.log(`\n=== ${p.name} (mobile) ===`);
    console.log(JSON.stringify(a, null, 1));
  }

  ws.close();
  spawn("taskkill", ["//F", "//IM", "chrome.exe"], { stdio: "ignore" });
  process.exit(0);
}
main().catch((e) => { console.error(e.message); process.exit(1); });
