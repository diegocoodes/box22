import { expect, test } from "@playwright/test";

test("gallery moves right across the viewport without visible playback controls", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/#trabalhos");
  const carousel = page.getByRole("region", { name: "Galeria da Box22" });
  await expect(carousel).toHaveAttribute("data-webgl", "true");
  const box = (await carousel.boundingBox())!;
  expect(box.x).toBe(0);
  expect(box.width).toBe(1440);
  await expect(carousel.locator(".liquid-carousel-counter")).toHaveCount(0);
  await expect(carousel.locator(".liquid-carousel-controls")).toHaveCount(0);
  await expect(page.locator(".gallery-hint, .about-art, .about-backdrop")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /Cuidar do seu carro é o nosso ofício/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /Paixão por carros/ })).toBeVisible();
  await expect(page.locator("#trabalhos .animated-border")).toHaveCount(0);
  await expect(page.locator("#trabalhos")).not.toContainText("O estúdio, os carros e o trabalho de cada dia.");
  await expect(page.getByRole("link", { name: "Mais no Instagram", exact: true })).toHaveCount(0);
  // In the infinite row, moving the photos right brings the last photo into
  // the centre from the left before the first one repeats.
  await expect(carousel.locator(".liquid-carousel-caption > p")).toHaveText("O dia a dia na Box22", { timeout: 15_000 });
  await carousel.focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await expect(carousel.locator(".liquid-carousel-caption > p")).toHaveText("Lavagem detalhada");
  await page.keyboard.press("ArrowLeft");
  await expect(carousel.locator(".liquid-carousel-caption > p")).toHaveText("O dia a dia na Box22");
});

test("glass carousel supports keyboard navigation, drag and photo enlargement", async ({ page }) => {
  await page.goto("/#trabalhos");
  const carousel = page.getByRole("region", { name: "Galeria da Box22" });
  await expect(carousel).toHaveAttribute("data-webgl", "true");
  await carousel.focus();
  await page.keyboard.press("ArrowRight");
  await expect(carousel.locator(".liquid-carousel-caption > p")).toHaveText("Cada carro, um cuidado");
  await page.getByRole("button", { name: "Ampliar foto", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").getByRole("img")).toHaveAttribute("alt", /BMW preto/);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Ampliar foto", exact: true })).toBeFocused();
  const canvas = carousel.locator("canvas");
  const box = (await canvas.boundingBox())!;
  const start = await carousel.locator(".liquid-carousel-caption > p").textContent();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.5, { steps: 15 });
  await page.mouse.up();
  await expect(carousel.locator(".liquid-carousel-caption > p")).not.toHaveText(start!);
  for (const section of ["#servicos", "#contato"]) {
    await page.locator(section).scrollIntoViewIfNeeded();
    await expect(page.locator(`${section} .metal-background [data-webgl]`)).toHaveAttribute("data-webgl", "true");
  }
});

test("without WebGL the photos, keyboard navigation and contacts remain usable", async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      if (/webgl/i.test(type)) return null;
      return Reflect.apply(getContext, this, [type, ...args]);
    } as typeof getContext;
  });
  await page.goto("/#trabalhos");
  const carousel = page.getByRole("region", { name: "Galeria da Box22" });
  await expect(carousel).toHaveAttribute("data-webgl", "false");
  await expect(carousel.getByRole("img")).toBeVisible();
  await carousel.focus();
  await page.keyboard.press("ArrowRight");
  await expect(carousel.getByRole("img")).toHaveAttribute("alt", /BMW preto/);
  await page.locator("#contato").scrollIntoViewIfNeeded();
  await expect(page.locator("#contato .metal-background [data-webgl]")).toHaveAttribute("data-webgl", "false");
  await expect(page.getByRole("button", { name: "Continuar no WhatsApp" })).toBeVisible();
});

test("reduced motion uses a static gallery and borders while preserving navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#trabalhos");
  const carousel = page.getByRole("region", { name: "Galeria da Box22" });
  await expect(carousel).toHaveAttribute("data-webgl", "false");
  await expect(carousel.locator("canvas")).toHaveCount(0);
  await carousel.focus();
  await page.keyboard.press("ArrowRight");
  await expect(carousel.getByRole("img")).toHaveAttribute("alt", /BMW preto/);
  expect(await page.locator(".gallery-carousel-frame").evaluate((element) => getComputedStyle(element, "::after").animationName)).toBe("none");
});
