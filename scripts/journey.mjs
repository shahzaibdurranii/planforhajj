import { chromium } from "playwright";

/**
 * Verifies the five journey pages: the Hajj/Umrah switch actually swaps
 * content, the checklist persists, and nothing overflows horizontally.
 *
 * BASE_URL=http://localhost:3100 node scripts/journey.mjs
 */

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const PATHS = ["/", "/guide", "/story", "/checklist", "/tips", "/agencies"];
const WIDTHS = [390, 768, 1440];

const browser = await chromium.launch();
const problems = [];
const log = (...args) => console.log(...args);

/* ---------------- overflow audit ---------------- */
for (const width of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const p = await ctx.newPage();
  for (const path of PATHS) {
    await p.goto(BASE + path, { waitUntil: "networkidle" });
    await p.waitForTimeout(400);
    const { viewport, scrollWidth } = await p.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    if (scrollWidth > viewport) {
      problems.push(`OVERFLOW ${path} @${width}: ${scrollWidth} > ${viewport}`);
    }
  }
  await ctx.close();
  log(`overflow ${width}px: done`);
}

/* ---------------- behaviour ---------------- */
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
p.on("pageerror", (e) => problems.push(`[pageerror] ${e.message}`));
p.on("console", (m) => {
  if (m.type() === "error") problems.push(`[console] ${m.text()}`);
});

async function toggle(page) {
  const hajj = await page.locator("main").innerText();
  await page.getByRole("radio", { name: /Umrah/ }).first().click();
  await page.waitForTimeout(600);
  const umrah = await page.locator("main").innerText();
  return { changed: hajj !== umrah, hajjLen: hajj.length, umrahLen: umrah.length };
}

for (const path of ["/guide", "/tips", "/agencies"]) {
  await p.goto(BASE + path, { waitUntil: "networkidle" });
  await p.waitForTimeout(500);
  const r = await toggle(p);
  log(`${path} hajj/umrah switch: changed=${r.changed} (${r.hajjLen} → ${r.umrahLen})`);
  if (!r.changed) problems.push(`${path}: journey switch did not change content`);
}

await p.goto(`${BASE}/story`, { waitUntil: "networkidle" });
await p.waitForTimeout(500);
const story = await toggle(p);
log(`/story hajj/umrah switch: changed=${story.changed}`);
if (!story.changed) problems.push("/story: journey switch did not change content");

/* checklist: tick, reload, count */
await p.goto(`${BASE}/checklist`, { waitUntil: "networkidle" });
await p.waitForTimeout(500);
const hajjItems = await p.locator('input[type="checkbox"]').count();
await p.locator('input[type="checkbox"]').first().check({ force: true });
await p.locator('input[type="checkbox"]').nth(1).check({ force: true });
await p.waitForTimeout(300);
await p.reload({ waitUntil: "networkidle" });
await p.waitForTimeout(600);
const persisted = await p.locator('input[type="checkbox"]:checked').count();
log(`/checklist: ${hajjItems} hajj items, ${persisted} persisted after reload`);
if (persisted !== 2) problems.push(`/checklist: persistence broken (${persisted})`);
await p.getByRole("button", { name: "Reset" }).click();
await p.waitForTimeout(300);
const afterReset = await p.locator('input[type="checkbox"]:checked').count();
log(`/checklist: ${afterReset} checked after reset`);
if (afterReset !== 0) problems.push("/checklist: reset broken");
await p.getByRole("radio", { name: /Umrah/ }).click();
await p.waitForTimeout(500);
const umrahItems = await p.locator('input[type="checkbox"]').count();
log(`/checklist: ${umrahItems} umrah items`);
if (umrahItems >= hajjItems) problems.push("/checklist: umrah list should be shorter");

await ctx.close();
await browser.close();

if (problems.length) {
  console.log(`\nPROBLEMS:\n- ${problems.join("\n- ")}`);
  process.exitCode = 1;
} else {
  console.log("\nALL CHECKS PASSED");
}