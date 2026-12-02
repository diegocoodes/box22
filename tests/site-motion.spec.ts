import { expect, test } from "@playwright/test";

test("direct section links reach their target when scroll animations initialize", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#contato");
  await expect(page.locator("main")).toHaveAttribute("data-motion", "active");
  await expect.poll(() => page.locator("#contato").evaluate((section) => {
    const { top } = section.getBoundingClientRect();
    return top >= 0 && top < 160;
  })).toBe(true);
  await expect.poll(() => page.locator("#contact-title .motion-letter").evaluateAll((letters) =>
    letters.length > 0 && letters.every((letter) => getComputedStyle(letter).opacity === "1"),
  )).toBe(true);
  await page.locator(".quote-form").scrollIntoViewIfNeeded();
  await expect(page.locator(".quote-form")).toHaveCSS("opacity", "1");
  await expect(page.getByRole("button", { name: "Continuar no WhatsApp" })).toBeVisible();
});

test("opening settles, headings reveal on scroll and contact remains keyboard accessible", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).toHaveAttribute("data-motion", "active");
  await expect(page.getByRole("heading", { name: "BOX22", exact: true })).toBeVisible();
  await expect.poll(() => page.locator(".hero-character").evaluateAll((letters) =>
    letters.every((letter) => getComputedStyle(letter).opacity === "1"),
  )).toBe(true);
  const progress = page.locator(".scroll-progress");
  const start = (await progress.boundingBox())!.width;
  await page.locator("#about-title").scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator("#about-title .motion-letter").evaluateAll((letters) =>
    letters.length > 0 && letters.every((letter) => getComputedStyle(letter).opacity === "1"),
  )).toBe(true);
  await expect(page.locator("#about-title")).toHaveAccessibleName("Paixão por carros. Cuidado em cada detalhe.");
  await page.locator("#contato").scrollIntoViewIfNeeded();
  await page.getByLabel("Seu veículo").focus();
  await expect(page.locator(".quote-form")).toHaveCSS("opacity", "1");
  await expect(page.getByRole("button", { name: "Continuar no WhatsApp" })).toBeVisible();
  await expect.poll(async () => (await progress.boundingBox())!.width).toBeGreaterThan(start + 100);
});

test("switching to reduced motion restores all text and stops decorative motion", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).toHaveAttribute("data-motion", "active");
  await page.locator("#sobre").scrollIntoViewIfNeeded();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("main")).toHaveAttribute("data-motion", "reduced");
  await expect.poll(() => page.locator(".motion-letter").evaluateAll((letters) =>
    letters.every((letter) => getComputedStyle(letter).opacity === "1" && getComputedStyle(letter).transform === "none"),
  )).toBe(true);
  await expect(page.locator(".hero-character").first()).toHaveCSS("animation-name", "none");
  await expect(page.locator(".hero-cta")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".scroll-progress")).toBeHidden();
  await page.locator("#contato").scrollIntoViewIfNeeded();
  await expect(page.locator(".quote-form")).toHaveCSS("opacity", "1");
});

test("content and direct contacts remain available without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    await page.goto(baseURL!);
    await expect(page.getByRole("heading", { name: "BOX22", exact: true })).toBeVisible();
    await page.locator("#sobre").scrollIntoViewIfNeeded();
    await expect(page.getByRole("heading", { name: /Paixão por carros/ })).toBeVisible();
    await page.locator("#contato").scrollIntoViewIfNeeded();
    await expect(page.locator(".contact-direct a[href^='https://wa.me/']").first()).toBeVisible();
    await expect(page.locator(".quote-form")).toHaveCSS("opacity", "1");
  } finally {
    await context.close();
  }
});
