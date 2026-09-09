import { expect, test } from "@playwright/test";
import { preparePage } from "./helpers/locale-layout";

test("business and other subpage heroes share the same mobile height", async ({ page }) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 900 },
  ]) {
    await page.setViewportSize(viewport);

    for (const route of [
      "business-ax",
      "business-embedded",
      "business-si",
      "solution-cubeon",
      "about",
      "license-qt",
    ]) {
      await page.goto(`/ko/${route}`, { waitUntil: "domcontentloaded" });
      const hero = page.locator("main section[aria-labelledby$='-hero-title']").first();

      await expect(hero).toBeVisible();
      await expect
        .poll(() => hero.evaluate((element) => element.getBoundingClientRect().height))
        .toBe(760);
    }
  }
});

test("subpage hero serves the matching inline video at 390px", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await preparePage(page, "/ko/business-ax");

  const heroVideo = page.locator("main video").first();
  const heroOverlay = page.locator(".subpage-hero-overlay").first();
  await expect(heroVideo).toBeVisible();
  await expect(heroVideo).toHaveCSS("z-index", "0");
  await expect(heroOverlay).toHaveCSS("z-index", "1");
  await expect(heroOverlay).toHaveCSS("background-color", "rgba(0, 0, 0, 0.35)");
  await expect(heroVideo.locator("source")).toHaveAttribute("src", "/assets/banners/AX.webm");
  await expect
    .poll(() =>
      heroVideo.evaluate(
        (video: HTMLVideoElement) =>
          video.muted && video.loop && video.playsInline && video.paused && video.currentTime === 0,
      ),
    )
    .toBe(true);
});

test("subpage hero autoplays the matching video at 1440px", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ko/business-ax", { waitUntil: "domcontentloaded" });

  const heroVideo = page.locator("main video").first();
  await expect(heroVideo).toBeVisible();
  await expect
    .poll(() => heroVideo.evaluate((video: HTMLVideoElement) => !video.paused))
    .toBe(true);
});

test("home hero serves posters and nested video sources", async ({ page }) => {
  const response = await page.request.get("/ko/index");
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  expect(html).toContain("/assets/videos/home/ax-poster.jpg");
  expect(html).not.toMatch(/<video[^>]+src="\/assets\/videos\/home\//);

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ko/index", { waitUntil: "domcontentloaded" });
  const firstVideoSource = page.locator('video source[type="video/mp4"]').first();
  await expect(firstVideoSource).toHaveAttribute("src", "/assets/videos/home/ax.mp4", {
    timeout: 2500,
  });
});
