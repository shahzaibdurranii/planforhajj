import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const OUT = ".next/shots";

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const errors = [];

async function page(viewport) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(`[console] ${m.text()}`);
  });
  p.on("pageerror", (e) => errors.push(`[pageerror] ${e.message}`));
  return { ctx, p };
}

async function revealAll(p) {
  await p.evaluate(
    () =>
      new Promise((resolve) => {
        let y = 0;
        const step = () => {
          y += 350;
          window.scrollTo(0, y);
          if (y < document.documentElement.scrollHeight) requestAnimationFrame(step);
          else resolve();
        };
        step();
      }),
  );
  await p.waitForTimeout(1200);
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(600);
}

async function shot(p, name, fullPage = false) {
  await p.screenshot({ path: `${OUT}/${name}.png`, fullPage });
  console.log(`shot: ${name}`);
}

const { ctx: dctx, p: dp } = await page({ width: 1440, height: 900 });

// ---- Home ----
await dp.goto(BASE, { waitUntil: "networkidle" });
await dp.waitForTimeout(900);
await revealAll(dp);
await shot(dp, "desktop-home", true);

// Urdu presence check
const urduCount = await dp.locator(".urdu").count();
const rtlOk = urduCount > 0 ? await dp.locator(".urdu").first().getAttribute("dir") : "none";
console.log(`URDU BLOCKS HOME: ${urduCount}, dir=${rtlOk}`);

// ---- Shop ----
await dp.goto(`${BASE}/shop`, { waitUntil: "networkidle" });
await dp.waitForTimeout(700);
await shot(dp, "desktop-shop", true);
await dp.getByRole("tab", { name: "Accessories" }).click();
await dp.waitForTimeout(400);
console.log("ACCESSORIES CARDS:", await dp.locator("section article").count());
await dp.getByRole("tab", { name: "All Products" }).click();
await dp.waitForTimeout(300);

// ---- Product detail ----
await dp.goto(`${BASE}/products/hajj-savings-box`, { waitUntil: "networkidle" });
await dp.waitForTimeout(700);
await shot(dp, "desktop-product", true);
const thumbs = dp.getByRole("button", { name: "View photo 2" });
if ((await thumbs.count()) > 0) {
  await thumbs.first().click();
  await dp.waitForTimeout(400);
  console.log("GALLERY SWITCH: ok");
}

// Add to cart from product page
await dp.getByRole("button", { name: "Add to Cart · PKR 2,499" }).click();
await dp.waitForTimeout(800);
await shot(dp, "desktop-cart-drawer");
// upsell
await dp.getByRole("button", { name: "Add", exact: true }).click();
await dp.waitForTimeout(400);
const checkoutBtn = dp.getByRole("button", { name: /^Checkout · PKR/ });
console.log("CHECKOUT:", await checkoutBtn.innerText());
await checkoutBtn.click();
await dp.waitForTimeout(700);
await shot(dp, "desktop-checkout");
await dp.locator("#checkout-name").fill("Abdullah Khan");
await dp.locator("#checkout-phone").fill("03001234567");
await dp.locator("#checkout-address").fill("House 12, Street 4, DHA Lahore");
await dp.getByText("Online payment", { exact: true }).click();
await dp.getByRole("button", { name: "Continue to Payment" }).click();
await dp.getByText("Meezan Bank Limited").waitFor({ timeout: 5000 });
await shot(dp, "desktop-checkout-payment");
await dp.getByRole("button", { name: "Back to details" }).click();
await dp.getByText("Cash on delivery", { exact: true }).click();
const [popup] = await Promise.all([
  dp.waitForEvent("popup", { timeout: 8000 }).catch(() => null),
  dp.getByRole("button", { name: "Place Order · Cash on Delivery" }).click(),
]);
console.log("WHATSAPP URL:", popup ? popup.url() : "(none)");
if (popup) await popup.close();
await dp.waitForTimeout(600);
await shot(dp, "desktop-checkout-success");
await dp.getByRole("button", { name: "Close" }).first().click();
await dp.waitForTimeout(400);
console.log("CART BADGE AFTER:", JSON.stringify((await dp.getByRole("button", { name: /Open cart/ }).innerText()).trim()));

// ---- Calculator ----
await dp.goto(`${BASE}/calculator`, { waitUntil: "networkidle" });
await dp.waitForTimeout(700);
await shot(dp, "desktop-calculator", true);
await dp.locator("#target-amount").fill("2000000");
await dp.locator("#target-amount").blur();
const dur = dp.getByRole("slider", { name: "Savings duration in years" });
await dur.focus();
await dp.keyboard.press("ArrowLeft");
await dp.keyboard.press("ArrowLeft");
await dp.waitForTimeout(400);
const daily = await dp.locator("text=PKR per day").locator("..").innerText();
console.log("DAILY:", daily.replace(/\n/g, " | "));
await shot(dp, "desktop-calculator-plan");

// ---- Fazail ----
await dp.goto(`${BASE}/fazail`, { waitUntil: "networkidle" });
await dp.waitForTimeout(700);
await revealAll(dp);
await shot(dp, "desktop-fazail", true);
console.log("URDU BLOCKS FAZAIL:", await dp.locator(".urdu").count());
console.log("ARABIC BLOCKS:", await dp.locator('[lang="ar"]').count());

// ---- Framework ----
await dp.goto(`${BASE}/framework`, { waitUntil: "networkidle" });
await dp.waitForTimeout(700);
await dp.getByRole("tab", { name: /Halal savings/ }).click();
await dp.waitForTimeout(500);
await shot(dp, "desktop-framework", true);

// ---- FAQ ----
await dp.goto(`${BASE}/faq`, { waitUntil: "networkidle" });
await dp.waitForTimeout(700);
await dp.getByRole("button", { name: "Is this a savings account or investment product?" }).click();
await dp.waitForTimeout(500);
const ld = await dp.evaluate(() => {
  const el = document.querySelector('script[type="application/ld+json"]');
  if (!el) return null;
  try {
    return JSON.parse(el.textContent)?.["@type"];
  } catch {
    return "invalid-json";
  }
});
console.log("JSON-LD:", ld);
await shot(dp, "desktop-faq", true);

// ---- About ----
await dp.goto(`${BASE}/about`, { waitUntil: "networkidle" });
await dp.waitForTimeout(700);
await revealAll(dp);
await shot(dp, "desktop-about", true);

// ---- Contact ----
await dp.goto(`${BASE}/contact`, { waitUntil: "networkidle" });
await dp.waitForTimeout(700);
await shot(dp, "desktop-contact", true);
await dp.locator("#contact-name").fill("Test User");
await dp.locator("#contact-phone").fill("03001234567");
await dp.locator("#contact-message").fill("Hello, testing the form.");
await dp.getByRole("button", { name: "Send Message" }).click();
await dp.waitForTimeout(500);
console.log("CONTACT SUCCESS:", await dp.getByText("Message received").count());
await shot(dp, "desktop-contact-success");

// ---- Mobile ----
const { ctx: mctx, p: mp } = await page({ width: 390, height: 844 });
await mp.goto(BASE, { waitUntil: "networkidle" });
await mp.waitForTimeout(900);
await revealAll(mp);
await shot(mp, "mobile-home", true);
await mp.getByRole("button", { name: "Open menu" }).click();
await mp.waitForTimeout(600);
await shot(mp, "mobile-menu");
await mp.getByRole("link", { name: "Shop", exact: true }).first().click();
await mp.waitForTimeout(900);
await shot(mp, "mobile-shop", true);
await mp.getByRole("button", { name: "Add to Cart" }).first().click();
await mp.waitForTimeout(800);
await shot(mp, "mobile-cart");
await mp.keyboard.press("Escape");
await mp.waitForTimeout(400);
await mp.goto(`${BASE}/products/complete-family-hajj-kit`, { waitUntil: "networkidle" });
await mp.waitForTimeout(700);
await shot(mp, "mobile-product", true);

console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "NO CONSOLE ERRORS");
await dctx.close();
await mctx.close();
await browser.close();
