import { expect, test } from "@playwright/test";
import { preparePage, routes, viewports } from "./helpers/locale-layout";

for (const viewport of viewports) {
  test.describe(`${viewport.name}px locale layout`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const route of routes) {
      test(`${route} has no horizontal overflow`, async ({ page }) => {
        await preparePage(page, route);
        const overflow = await page.evaluate(() => ({
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
        }));
        expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

        if (viewport.width <= 768) {
          const overflowingText = await page
            .locator("h1, h2, h3, h4, h5, h6, p, li, dd, small")
            .evaluateAll((elements) =>
              elements.flatMap((element) => {
                const rect = element.getBoundingClientRect();
                const computed = getComputedStyle(element);
                const isVisible =
                  rect.width >= 40 &&
                  rect.height > 0 &&
                  computed.display !== "none" &&
                  computed.visibility !== "hidden" &&
                  Number(computed.opacity) > 0;

                if (!isVisible || element.scrollWidth <= element.clientWidth + 8) return [];
                return [
                  {
                    clientWidth: element.clientWidth,
                    scrollWidth: element.scrollWidth,
                    text: element.textContent?.trim().slice(0, 80),
                  },
                ];
              }),
            );
          expect(overflowingText).toEqual([]);
        }
      });
    }
  });
}

test("Korean pages use word-boundary wrapping without changing English", async ({ page }) => {
  test.setTimeout(90_000);

  for (const width of [320, 360, 390, 430, 600, 720, 768]) {
    await page.setViewportSize({ width, height: 900 });

    for (const locale of ["ko", "en"] as const) {
      await preparePage(page, `/${locale}/index`);
      const textFlow = await page.locator("body").evaluate((element) => {
        const computed = getComputedStyle(element);
        return { overflowWrap: computed.overflowWrap, wordBreak: computed.wordBreak };
      });
      const headingFlow = await page.locator("h1").evaluate((element) => {
        const computed = getComputedStyle(element);
        return {
          textWrap: computed.getPropertyValue("text-wrap"),
          whiteSpace: computed.whiteSpace,
        };
      });
      const proseFlow = await page
        .locator("p")
        .first()
        .evaluate((element) => {
          const computed = getComputedStyle(element);
          return {
            textWrap: computed.getPropertyValue("text-wrap"),
            whiteSpace: computed.whiteSpace,
          };
        });

      expect(textFlow.wordBreak).toBe(locale === "ko" ? "keep-all" : "normal");
      expect(textFlow.overflowWrap).toBe(locale === "ko" ? "break-word" : "normal");
      expect(headingFlow.textWrap).toBe(locale === "ko" ? "balance" : "wrap");
      if (locale === "ko") expect(headingFlow.whiteSpace).toBe("normal");
      expect(proseFlow.textWrap).toBe(locale === "ko" ? "pretty" : "wrap");
      expect(proseFlow.whiteSpace).toBe("normal");
    }
  }

  for (const width of [1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const locale of ["ko", "en"] as const) {
      await preparePage(page, `/${locale}/index`);
      const textFlow = await page.locator("body").evaluate((element) => {
        const computed = getComputedStyle(element);
        return { overflowWrap: computed.overflowWrap, wordBreak: computed.wordBreak };
      });
      expect(textFlow.wordBreak).toBe(locale === "ko" ? "keep-all" : "normal");
      expect(textFlow.overflowWrap).toBe(locale === "ko" ? "break-word" : "normal");
    }
  }
});

test("Korean mobile releases presentation-only forced line breaks", async ({ page }) => {
  test.setTimeout(60_000);

  for (const width of [390, 768]) {
    await page.setViewportSize({ width, height: 900 });

    for (const locale of ["ko", "en"] as const) {
      await preparePage(page, `/${locale}/business-embedded`);
      const heroHeading = page.locator("main section").first().locator("h1");
      const heroFlow = await heroHeading.evaluate((element) => ({
        display: getComputedStyle(element).display,
        lineDisplay: getComputedStyle(element.querySelector("span")!).display,
      }));
      const businessLineDisplay = await page
        .locator('section[aria-labelledby$="-what-title"] p span')
        .first()
        .evaluate((element) => getComputedStyle(element).display);

      expect(heroFlow.display).toBe(locale === "ko" ? "block" : "flex");
      expect(heroFlow.lineDisplay).toBe(locale === "ko" ? "inline" : "block");
      expect(businessLineDisplay).toBe(locale === "ko" || width <= 600 ? "inline" : "block");
    }
  }
});
test("Korean home keeps the identity section stable during mobile entry", async ({ page }) => {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 430, height: 932 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/ko/index", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate((height) => window.scrollTo(0, Math.round(height * 0.55)), viewport.height);
    await page.waitForTimeout(100);

    const metrics = await page.locator("[data-typo-section]").evaluate((section) => {
      const animatedItems = [
        section.querySelector<HTMLElement>("[data-typo-open]"),
        section.querySelector<HTMLElement>("[data-typo-cube]"),
        section.querySelector<HTMLElement>("[data-typo-copy]"),
      ];

      return animatedItems.map((item) => {
        const rect = item!.getBoundingClientRect();
        return {
          left: rect.left,
          right: rect.right,
          opacity: getComputedStyle(item!).opacity,
          transform: item!.style.transform,
          visibility: getComputedStyle(item!).visibility,
        };
      });
    });

    expect(metrics.every(({ left }) => left >= 19)).toBe(true);
    expect(metrics.every(({ right }) => right <= viewport.width - 19)).toBe(true);
    expect(metrics.every(({ opacity }) => opacity === "1")).toBe(true);
    expect(metrics.every(({ transform }) => transform === "none")).toBe(true);
    expect(metrics.every(({ visibility }) => visibility === "visible")).toBe(true);
  }
});

test("English mobile cards match the first card height while Korean stays compact", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let koreanCardHeight = 0;

  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/index`);
    const cards = page.locator("[data-cases-section] a:has(ul)");
    const metrics = await cards.evaluateAll((items) =>
      items.slice(0, 4).map((card) => {
        const cardRect = card.getBoundingClientRect();
        const lastItemRect = card.querySelector("li:last-child")!.getBoundingClientRect();
        return {
          height: cardRect.height,
          bottomGap: cardRect.bottom - lastItemRect.bottom,
          clientHeight: card.clientHeight,
          scrollHeight: card.scrollHeight,
        };
      }),
    );

    expect(metrics.every(({ clientHeight, scrollHeight }) => scrollHeight <= clientHeight)).toBe(
      true,
    );
    const firstCardHeight = metrics[0]!.height;
    expect(metrics.every(({ height }) => height >= 525 && height < 640)).toBe(true);
    expect(metrics.every(({ height }) => Math.abs(height - firstCardHeight) <= 1)).toBe(true);
    expect(metrics.every(({ bottomGap }) => bottomGap >= 21)).toBe(true);

    if (locale === "ko") koreanCardHeight = firstCardHeight;
    else expect(firstCardHeight).toBeGreaterThan(koreanCardHeight);
  }
});
