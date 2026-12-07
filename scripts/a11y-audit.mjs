// Accessibility audit: axe (WCAG 2.2 AA) on every page, dark and light, desktop and phone,
// plus sideways-scroll and reduced-motion checks.
// Run against a production build:  npm run build && npm start -- -p 3100   then   npm run audit:a11y
import { spawn } from "node:child_process";
import { readFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const [base = "http://localhost:3100", axePath = "node_modules/axe-core/axe.min.js"] = process.argv.slice(2);
const axe = readFileSync(axePath, "utf8");
const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9400 + Math.floor(Math.random() * 400);
const proc = spawn(chrome, ["--headless=new", "--disable-gpu", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "ax-"))}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let targets;
for (let i = 0; i < 60; i++) { try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
const ws = new WebSocket(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send("Page.enable"); await send("Runtime.enable");

const pages = ["/", "/work/warden", "/work/supportlens", "/work/astra", "/work/nexusdb", "/work/aegis-dpi", "/work/cursorwire", "/ctf", "/ctf/rootrush"];
const seen = new Map();
for (const [w, h, mobile] of [[1440, 900, false], [375, 812, true]]) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile });
  for (const theme of ["dark", "light"]) {
    for (const path of pages) {
      await send("Page.navigate", { url: base + path });
      await sleep(1200);
      await evaluate(`localStorage.setItem("theme","${theme}")`);
      await send("Page.reload", {});
      await sleep(2500); // let line draw-in finish
      await evaluate(axe);
      const res = await evaluate(`axe.run(document, { runOnly: { type: "tag", values: ["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"] } }).then(r => r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0,4).map(n => ({ t: n.target.join(" "), s: (n.failureSummary||"").split(String.fromCharCode(10)).slice(1,2).join(" ").slice(0,160) })) })))`);
      const overflow = await evaluate(`document.documentElement.scrollWidth > document.documentElement.clientWidth + 1`);
      if (overflow) (res || []).push({ id: "horizontal-overflow", impact: "serious", help: "Page scrolls sideways", nodes: [{ t: "html", s: "" }] });
      if (!Array.isArray(res)) console.log("axe did not run on", path);
      for (const v of res || []) {
        const key = v.id;
        if (!seen.has(key)) seen.set(key, { help: v.help, impact: v.impact, where: [] });
        seen.get(key).where.push({ ctx: `${w}px ${theme} ${path}`, nodes: v.nodes });
      }
    }
  }
}
// Reduced motion check on home
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Page.navigate", { url: base + "/" });
await sleep(2500);
const rm = await evaluate(`(() => { const svg = document.querySelector("figure svg"); const dots = svg && svg.querySelector("g"); return { svgPaused: svg?.animationsPaused(), dotsDisplay: dots && getComputedStyle(dots).display, runningCss: document.getAnimations().filter(a => a.playState === "running").map(a => a.animationName || a.constructor.name).slice(0,10), button: [...document.querySelectorAll("figure button")].map(b => b.textContent.trim()) }; })()`);

for (const [k, v] of seen) {
  console.log(`\n## ${k} (${v.impact}) ${v.help} — ${v.where.length} page/theme combos`);
  for (const w of v.where.slice(0, 3)) { console.log("  " + w.ctx); for (const n of w.nodes) console.log("    -", n.t, "|", n.s); }
}
console.log(seen.size ? "" : "\nNo axe violations.");
console.log("\nReduced motion:", JSON.stringify(rm));
ws.close(); proc.kill(); process.exit(0);
