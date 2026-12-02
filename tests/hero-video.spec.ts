import { expect, test } from "@playwright/test";

test("the hero loops its five-second local video without controls or a third-party player", async ({ page }) => {
  const externalRequests: string[] = [];
  page.on("request", (request) => {
    if (/youtube(?:-nocookie)?\.com/.test(request.url())) externalRequests.push(request.url());
  });
  await page.goto("/");
  const video = page.locator("video.hero-video");
  await expect(video).toHaveAttribute("data-ready", "true");
  await expect(video).toHaveJSProperty("muted", true);
  await expect(video).toHaveJSProperty("controls", false);
  await expect(video).toHaveJSProperty("loop", true);
  await expect(video).toHaveJSProperty("paused", false);
  const duration = await video.evaluate((element: HTMLVideoElement) => element.duration);
  expect(duration).toBeGreaterThanOrEqual(4.9);
  expect(duration).toBeLessThanOrEqual(5.1);
  await expect(video).toHaveJSProperty("videoWidth", 1920);
  await expect(video).toHaveJSProperty("videoHeight", 1080);
  await video.evaluate((element: HTMLVideoElement) => { element.currentTime = 4.9; });
  await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime)).toBeLessThan(1);
  await expect(video).toHaveJSProperty("paused", false);
  await expect(page.locator(".hero iframe")).toHaveCount(0);
  expect(externalRequests).toEqual([]);
});

test("reduced motion keeps the hero image without loading the video", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const requests: string[] = [];
  page.on("request", (request) => {
    if (/\.mp4|youtube(?:-nocookie)?\.com/.test(request.url())) requests.push(request.url());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "BOX22", exact: true })).toBeVisible();
  await expect(page.locator(".hero-media img")).toBeVisible();
  await expect(page.locator(".hero-video")).toHaveCount(0);
  expect(requests).toEqual([]);
});

test("an unavailable video preserves the hero image and contact link", async ({ page }) => {
  await page.route("**/videos/box22-hero-0-5.mp4", (route) => route.abort());
  const unavailable = page.waitForEvent("requestfailed", (request) =>
    request.url().endsWith("/videos/box22-hero-0-5.mp4"),
  );
  await page.goto("/");
  await unavailable;
  await expect(page.locator(".hero-video")).toHaveCount(0);
  await expect(page.locator(".hero-media img")).toBeVisible();
  await expect(page.locator(".hero-cta")).toHaveAttribute("href", /^https:\/\/wa.me\//);
});
