import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("mobile navigation supports Escape and section navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Abrir menu" });
  await toggle.click();
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(page.getByRole("navigation")).toBeHidden();
  await toggle.click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Contato", exact: true })
    .click();
  await expect(page).toHaveURL(/#contato$/);
  await expect(page.getByRole("navigation")).toBeHidden();
});

test("quote form prepares the entered details for the selected WhatsApp contact", async ({
  page,
}) => {
  await page.goto("/#contato");
  await page.evaluate(() => {
    window.open = (url) => {
      (window as unknown as { openedUrl: string }).openedUrl = String(url);
      return null;
    };
  });
  await page.getByLabel("Seu nome").fill("Marina");
  await page.getByLabel("Seu veículo").fill("Honda Civic 2020");
  await page
    .getByLabel("O que você precisa?")
    .selectOption("PINTURA");
  await page
    .getByLabel("Conte um pouco mais")
    .fill("Gostaria de avaliar a pintura do para-choque.");
  await page.getByLabel("Outro contato", { exact: true }).check();
  await page.getByRole("button", { name: "Continuar no WhatsApp" }).click();
  const opened = await page.evaluate(
    () => (window as unknown as { openedUrl: string }).openedUrl,
  );
  const url = new URL(opened);
  expect(url.origin + url.pathname).toBe("https://wa.me/5565993565910");
  const message = url.searchParams.get("text");
  expect(message).toContain("Marina");
  expect(message).toContain("Honda Civic 2020");
  expect(message).toContain("PINTURA");
  expect(message).toContain("para-choque");
  await expect(page.getByRole("status")).toContainText(
    "Envie a mensagem no WhatsApp",
  );
});

test("direct contacts, metadata and verified Google Maps content are accurate", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Box22.*Pintura/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /WhatsApp/,
  );
  for (const phone of ["5565999333110", "5565993565910"]) {
    const link = page.locator(
      `.contact-direct a[href^="https://wa.me/${phone}"]`,
    );
    await expect(link).toHaveCount(1);
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.searchParams.get("text")).toBe(
      "Olá! Gostaria de solicitar um orçamento para meu veículo. Posso enviar algumas fotos?",
    );
  }
  await expect(page.locator(".work-item")).toHaveCount(6);
  await expect(page.locator(".reviews-section")).toHaveCount(1);
  const reviews = page.locator('.reviews-grid:not([aria-hidden="true"])');
  await expect(reviews.locator("figure")).toHaveCount(4);
  await expect(reviews).toContainText("Josemar Silva");
  await expect(reviews).toContainText(
    "Atendimento e serviços de perfeição 👏",
  );
  await expect(reviews).toContainText(
    "Profissionais devidamente uniformizados e atenciosos.",
  );
  await expect(page.locator(".google-rating")).toHaveAccessibleName(/4,9 de 5/);
  await expect(
    page.getByRole("link", {
      name: "Ver avaliações no Google",
      exact: true,
    }),
  ).toHaveAttribute(
    "href",
    "https://www.google.com/maps?cid=10612548424117371164&hl=pt-BR",
  );
  await expect(page.locator(".location-layout")).toContainText(
    "Av. Rio Pirain, 335",
  );
});

for (const width of [390, 1440]) {
  test(`reviews move left across the viewport, stay readable and support reduced motion at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#avaliacoes");
    await page.mouse.move(0, 0);
    const track = page.locator(".reviews-track");
    const x = () => track.evaluate((element) => element.getBoundingClientRect().x);
    const start = await x();
    await expect.poll(x).toBeLessThan(start - 3);
    const marquee = page.locator(".reviews-marquee");
    const bounds = (await marquee.boundingBox())!;
    expect(bounds.x).toBe(0);
    expect(bounds.width).toBe(width);
    await expect(marquee).toHaveCSS("mask-image", "none");
    const cards = page.locator('.reviews-grid:not([aria-hidden="true"]) .review');
    await expect(cards).toHaveCount(4);
    for (const card of await cards.all()) {
      expect(await card.locator("blockquote").evaluate((element) => element.scrollHeight <= element.clientHeight)).toBe(true);
    }

    await expect(page.getByRole("button", { name: "Pausar movimento" })).toHaveCount(0);
    await page.locator(".reviews-marquee").hover();
    await expect(track).toHaveCSS("animation-play-state", "paused");
    await expect(cards.first()).toHaveCSS("animation-play-state", "paused");
    await page.mouse.move(0, 0);
    await expect(track).toHaveCSS("animation-play-state", "running");

    const links = page.locator('.reviews-grid:not([aria-hidden="true"]) a');
    for (const link of await links.all()) {
      await link.focus();
      await expect(link).toBeInViewport();
      await expect(track).toHaveCSS("animation-name", "none");
    }

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(track).toHaveCSS("animation-name", "none");
    await expect(page.locator('.reviews-grid[aria-hidden="true"]')).toBeHidden();
    await expect(cards.first()).toHaveCSS("animation-name", "none");
    expect(await cards.first().evaluate((element) => getComputedStyle(element, "::after").animationName)).toBe("none");
    for (const brand of ["GYEON", "3M"]) {
      const logo = page.getByRole("img", { name: brand, exact: true });
      await logo.scrollIntoViewIfNeeded();
      await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    }
  });
}

test("service selection supports keyboard navigation and updates its contact link", async ({
  page,
}) => {
  await page.goto("/#servicos");
  const ppf = page.getByRole("tab", { name: "PPF", exact: true });
  const film = page.getByRole("tab", { name: "PELÍCULA", exact: true });
  const coating = page.getByRole("tab", { name: "VITRIFICAÇÃO", exact: true });
  const painting = page.getByRole("tab", { name: "PINTURA", exact: true });
  await expect(page.getByRole("tab")).toHaveCount(4);
  await ppf.focus();
  await page.keyboard.press("ArrowDown");
  await expect(film).toBeFocused();
  await expect(film).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowDown");
  await expect(coating).toBeFocused();
  await expect(coating).toHaveAttribute("aria-selected", "true");
  const panel = page.getByRole("tabpanel");
  await expect(panel).toContainText("VITRIFICAÇÃO");
  const contact = new URL(
    (await panel.getByRole("link").getAttribute("href"))!,
  );
  expect(contact.searchParams.get("text")).toContain("vitrificação");
  await page.keyboard.press("End");
  await expect(painting).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("PINTURA");
  await page.keyboard.press("Home");
  await expect(ppf).toHaveAttribute("aria-selected", "true");
});

for (const width of [390, 1440]) {
  test(`service videos match their tabs and release previous players at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/#servicos");
    for (const [title, source] of [
      ["PPF", "/images/ppf.mp4"],
      ["PELÍCULA", "/images/pelicula1.mp4"],
      ["VITRIFICAÇÃO", "/images/vitrificação.mp4"],
    ]) {
      await page.getByRole("tab", { name: title, exact: true }).click();
      const video = page.locator("#servicos video");
      await expect(video).toHaveCount(1);
      await expect(video).toHaveAttribute("src", source);
      await video.scrollIntoViewIfNeeded();
      await expect(video).toHaveJSProperty("videoWidth", 720);
      await expect(video).toHaveJSProperty("videoHeight", 1280);
      await expect(video).toHaveJSProperty("paused", false);
      await expect(video).toHaveJSProperty("controls", false);
      await expect(video).toHaveJSProperty("muted", true);
      await expect(video).toHaveJSProperty("loop", true);
      const link = new URL((await page.getByRole("tabpanel").getByRole("link").getAttribute("href"))!);
      expect(link.searchParams.get("text")).toContain(title.toLowerCase());
    }
    await page.getByRole("tab", { name: "PINTURA", exact: true }).click();
    await expect(page.locator("#servicos video")).toHaveCount(0);
    await expect(page.getByRole("tabpanel").getByRole("img")).toHaveAttribute("src", "/images/box22-pintura-rodas.webp");
  });
}

test("workshop video plays in view without controls and supports pausing by keyboard", async ({ page }) => {
  const videoRequests: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/images/sobrebox.mp4") {
      videoRequests.push(request.url());
    }
  });
  await page.goto("/");
  const video = page.locator("#sobre video");
  await expect(video).toHaveAttribute("src", "/images/sobrebox.mp4");
  await expect(video).toHaveJSProperty("controls", false);
  await expect(video).toHaveJSProperty("muted", true);
  await expect(video).toHaveJSProperty("loop", true);
  await expect(video).toHaveAttribute("preload", "none");
  expect(videoRequests).toEqual([]);
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveJSProperty("paused", false);
  await expect(video).toHaveJSProperty("videoWidth", 720);
  await expect(video).toHaveJSProperty("videoHeight", 1280);
  await video.focus();
  await page.keyboard.press("Space");
  await expect(video).toHaveJSProperty("paused", true);
  await page.locator("#contato").scrollIntoViewIfNeeded();
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveJSProperty("paused", true);
  await video.focus();
  await page.keyboard.press("Enter");
  await expect(video).toHaveJSProperty("paused", false);
  await page.locator("#contato").scrollIntoViewIfNeeded();
  await expect(video).toHaveJSProperty("paused", true);
  expect(videoRequests.length).toBeGreaterThan(0);
  await expect(page.locator("#sobre")).not.toContainText("O nosso espaço. A sua confiança.");
  await expect(page.locator(".credentials-intro")).toHaveCount(0);
  await expect(page.locator('a[href*="olhardireto.com.br"]')).toHaveCount(0);
  const credentials = page.locator(".about-copy > .text-link + .credentials");
  await expect(credentials.getByRole("img")).toHaveCount(2);
});

test("reduced motion keeps the workshop poster and a static border until requested", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const requests: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/images/sobrebox.mp4") requests.push(request.url());
  });
  await page.goto("/#sobre");
  const video = page.locator("#sobre video");
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveJSProperty("paused", true);
  expect(requests).toEqual([]);
  await expect(page.locator(".about-video-frame")).toHaveCSS("animation-name", "none");
  await video.focus();
  await page.keyboard.press("Enter");
  await expect(video).toHaveJSProperty("paused", false);
});

test("a supplied workshop photo opens with its description and closes with Escape", async ({
  page,
}) => {
  await page.goto("/#trabalhos");
  const photo = page.getByRole("button", {
    name: "Ampliar: Lavagem detalhada",
  });
  await photo.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").getByRole("img")).toHaveAttribute(
    "alt",
    /Mercedes-Benz Classe G coberto de espuma/,
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(photo).toBeFocused();
});

for (const width of [360, 390, 768, 1024, 1440]) {
  test(`layout fits ${width}px without clipped content or broken assets`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator("h1")).toBeVisible();
    await page.locator("#contato").scrollIntoViewIfNeeded();
    await expect(
      page.getByRole("button", { name: "Continuar no WhatsApp" }),
    ).toBeVisible();
    await page.locator("#trabalhos").scrollIntoViewIfNeeded();
    await expect(page.getByRole("region", { name: "Galeria da Box22" })).toHaveAttribute("data-state", /^(ready|fallback|static)$/);
    // Load the complete gallery without scrolling moving elements or retaining
    // positional locators for the preview image removed after WebGL starts.
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = "eager";
          return img.decode().catch(() => {});
        }),
      );
    });
    const broken = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter(
            (image): image is HTMLImageElement =>
              image instanceof HTMLImageElement && !image.naturalWidth,
          )
          .map((image) => image.src),
      );
    expect(broken).toEqual([]);
    expect(errors).toEqual([]);
  });
}

for (const width of [390, 1440]) {
  test(`WCAG automated accessibility check at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(scan.violations).toEqual([]);
  });
}
