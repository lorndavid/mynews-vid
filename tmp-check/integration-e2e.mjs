import { spawn } from "node:child_process";
import { rmSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

// Resolve `ws` from a project dir that has it installed (frontend's next deps).
const wsRequire = createRequire(path.resolve("frontend/package.json"));
const WebSocket = wsRequire("ws");
const chromePath = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
const debugPort = 9229;
const profile = path.resolve("tmp-check/chrome-integration");

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function waitFor(port, url, ms = 20000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {}
    await sleep(400);
  }
  return false;
}

function cleanup() {
  spawn("taskkill", ["//PID", String(proc?.pid || 0), "//F", "//T"], { stdio: "ignore" }).on("error", () => {});
  spawn("taskkill", ["//F", "//IM", "chrome.exe"], { stdio: "ignore" });
}

function resetProfile() {
  spawn("taskkill", ["//F", "//IM", "chrome.exe"], { stdio: "ignore" });
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}

let proc;
async function main() {
  resetProfile();
  await sleep(800);
  proc = spawn(chromePath, [
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${profile}`,
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--window-size=1440,2000",
    "about:blank",
  ], { stdio: "ignore" });

  if (!(await waitFor(debugPort, `http://127.0.0.1:${debugPort}/json/version`, 15000))) {
    console.log("FAIL: chrome did not start");
    cleanup();
    process.exit(1);
  }

  // Pick a real page target (skip extension/service-worker tabs).
  const tabs = await (await fetch(`http://127.0.0.1:${debugPort}/json`)).json();
  const page = tabs.find((t) => t.type === "page" && !t.url.startsWith("chrome-extension://")) ?? tabs.find((t) => t.type === "page");
  if (!page) {
    console.log("FAIL: no page target");
    cleanup();
    process.exit(1);
  }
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
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });

  function send(method, params = {}) {
    return new Promise((resolve) => {
      const mid = ++id;
      pending.set(mid, resolve);
      ws.send(JSON.stringify({ id: mid, method, params }));
    });
  }

  async function evaluate(expr) {
    const res = await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
    if (res.result?.exceptionDetails) throw new Error(res.result.exceptionDetails.text + ": " + (res.result.exceptionDetails.exception?.description ?? ""));
    return res.result?.result?.value;
  }

  async function navigate(url) {
    await send("Page.navigate", { url });
    await sleep(3500);
  }

  async function setInput(selector, value) {
    await evaluate(`(() => {
      const el = document.querySelector(${JSON.stringify(selector)});
      if (!el) return false;
      const setter = Object.getOwnPropertyDescriptor(el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, "value").set;
      setter.call(el, ${JSON.stringify(value)});
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      return true;
    })()`);
  }

  const results = [];
  async function check(name, fn) {
    try {
      const ok = await fn();
      results.push([ok ? "PASS" : "FAIL", name]);
    } catch (e) {
      results.push(["FAIL", name + " — " + e.message]);
    }
  }

  await send("Runtime.enable");
  await send("Page.enable");

  // 1. Article page renders backend article with author + comments section
  await navigate("http://localhost:3000/en/article/khmer-banks-digital-payments-record");
  await check("article: backend title renders", async () =>
    (await evaluate(`document.body.innerText.includes("digital payment volumes")`)) === true);
  await check("article: author name resolves (registry)", async () =>
    (await evaluate(`document.body.innerText.includes("Sreymom Chan")`)) === true);
  await check("article: comments section present", async () =>
    (await evaluate(`!!document.querySelector("textarea[id=comment-content]")`)) === true);

  // 2. Submit a comment
  await check("comment: submit form works", async () => {
    await setInput("#comment-name", "Test Reader");
    await setInput("#comment-email", "reader@example.com");
    await setInput("#comment-content", "Great article, keep it up!");
    const submitted = await evaluate(`(() => {
      const form = document.querySelector("form");
      form.requestSubmit();
      return true;
    })()`);
    await sleep(2500);
    const queued = await evaluate(`document.body.innerText.includes("awaiting moderation")`);
    return submitted === true && queued === true;
  });

  // 3. Newsletter subscribe on the homepage
  await navigate("http://localhost:3000/en");
  await check("homepage: hero renders", async () =>
    (await evaluate(`document.querySelector("h1")?.textContent.length > 0`)) === true);
  await check("newsletter: subscribe works", async () => {
    const email = "e2e-" + Date.now() + "@example.com";
    await setInput("#newsletter-email", email);
    await evaluate(`(() => { const f = document.querySelector("#newsletter form"); f.requestSubmit(); return true; })()`);
    await sleep(2500);
    return (await evaluate(`document.body.innerText.includes("You're on the list")`)) === true;
  });

  // 4. Search from backend
  await navigate("http://localhost:3000/en/search?q=bank");
  await check("search: backend results", async () =>
    (await evaluate(`document.body.innerText.includes("result")`)) === true);

  // 5. Category page with backend articles + subcategory chips
  await navigate("http://localhost:3000/en/business/banking");
  await check("subcategory: chips + articles render", async () =>
    (await evaluate(`document.querySelectorAll("nav a").length > 0`)) === true);

  // 6. Admin still healthy + article workflow backend state
  const backendRes = await fetch("http://localhost:4000/api/v1/articles/latest");
  const backendJson = await backendRes.json();
  await check("backend: latest articles endpoint", async () => backendJson.success === true && backendJson.data.length > 0);

  console.log("=== Integration E2E ===");
  for (const [status, name] of results) console.log(`${status} ${name}`);
  const fails = results.filter(([s]) => s === "FAIL").length;
  console.log(`Console errors: ${consoleErrors.length}`);
  if (consoleErrors.length > 0) console.log(consoleErrors.slice(0, 5).join("\n"));
  console.log(fails === 0 && consoleErrors.length === 0 ? "ALL PASS" : "HAS FAILURES");

  ws.close();
  cleanup();
  process.exit(fails === 0 && consoleErrors.length === 0 ? 0 : 1);
}

main().catch((e) => { console.error(e); cleanup(); process.exit(1); });
