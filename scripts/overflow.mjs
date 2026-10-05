import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const TARGET = process.env.TARGET_PATH ?? "/";
const WIDTH = Number(process.env.WIDTH ?? 390);
const HEIGHT = Number(process.env.HEIGHT ?? 844);

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT } });
const p = await ctx.newPage();
await p.goto(BASE + TARGET, { waitUntil: "networkidle" });
await p.waitForTimeout(600);

const report = await p.evaluate(() => {
  const docWidth = document.documentElement.clientWidth;
  const out = {
    viewport: docWidth,
    scrollWidth: document.documentElement.scrollWidth,
    hiddenByClipping: 0,
    offenders: [],
  };

  const clippedByAncestor = (el) => {
    let node = el.parentElement;
    while (node && node !== document.body) {
      const ox = getComputedStyle(node).overflowX;
      if (ox === "hidden" || ox === "clip" || ox === "auto" || ox === "scroll") return true;
      node = node.parentElement;
    }
    return false;
  };

  for (const el of document.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.right <= docWidth + 1 && r.left >= -1) continue;
    const cls = el.getAttribute("class") ?? "";
    if (cls.includes("pointer-events-none") && cls.includes("absolute")) {
      out.hiddenByClipping += 1;
      continue;
    }
    out.offenders.push({
      tag: el.tagName.toLowerCase(),
      cls: cls.slice(0, 120),
      clipped: clippedByAncestor(el),
      left: Math.round(r.left),
      right: Math.round(r.right),
      w: Math.round(r.width),
    });
  }
  out.offenders = out.offenders.slice(0, 25);
  return out;
});

console.log(JSON.stringify(report, null, 2));
await browser.close();
