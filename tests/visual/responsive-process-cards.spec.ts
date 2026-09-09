import { expect, test } from "@playwright/test";

const targets = [
  {
    route: "business-si",
    section: "[aria-labelledby='si-what-title']",
    card: "[data-business-step]",
    visual: ":scope > div:first-child",
    description: ":scope > div:last-child > p",
    carousel: true,
  },
  {
    route: "business-embedded",
    section: "[aria-labelledby='embedded-what-title']",
    card: "[data-business-step]",
    visual: ":scope > div:first-child",
    description: ":scope > div:last-child > p",
    carousel: true,
  },
  {
    route: "business-ax",
    section: "[aria-labelledby='ax-what-title']",
    card: "[data-business-step]",
    visual: ":scope > div:first-child",
    description: ":scope > div:last-child > p",
    carousel: true,
  },
  {
    route: "solution-cubeon",
    section: "[aria-labelledby='cubeon-features-title']",
    card: "[data-feature-index]",
    visual: ":scope > span:first-child",
    description: ":scope > p",
    carousel: false,
    textOnlyVisual: true,
  },
  {
    route: "solution-dataq",
    section: "[aria-labelledby='qdata-features-title']",
    card: "[class*='featureList'] > div > article",
    visual: ":scope > div:first-child",
    description: ":scope > div:last-child > p",
    carousel: false,
  },
  {
    route: "solution-qdrive",
    section: "[aria-labelledby='qdrive-features-title']",
    card: "[class*='featureList'] > div",
    visual: ":scope > div:first-child",
    description: ":scope > div:last-child > p",
    carousel: false,
  },
  {
    route: "solution-traffic",
    section: "[aria-labelledby='qvision-features-title']",
    card: "[class*='featureList'] > div",
    visual: ":scope > div:first-child",
    description: ":scope > div:last-child > p",
    carousel: false,
  },
  {
    route: "solution-factoryq",
    section: "#factoryq-architecture",
    card: "[data-solution-progress-item]",
    visual: ":scope > div:first-child > span:first-child",
    description: ":scope > div:first-child > p",
    carousel: false,
    textOnlyVisual: true,
  },
  {
    route: "solution-agentq",
    section: "#agentq-architecture",
    card: "[data-solution-progress-item]",
    visual: ":scope > div:first-child > span:first-child",
    description: ":scope > div:first-child > p",
    carousel: false,
    textOnlyVisual: true,
  },
  {
    route: "solution-evcp",
    section: "#evcp-operations",
    card: "[data-solution-progress-item]",
    visual: ":scope > div:first-child > span:first-child",
    description: ":scope > div:first-child > p",
    carousel: false,
    textOnlyVisual: true,
  },
] as const;

test("process cards keep their visual hierarchy at responsive widths", async ({ page }) => {
  test.setTimeout(240_000);
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const viewport of [
    { width: 1024, height: 900 },
    { width: 768, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    const locales = viewport.width === 390 ? (["ko", "en"] as const) : (["ko"] as const);

    for (const locale of locales) {
      for (const target of targets) {
        await page.goto(`/${locale}/${target.route}`, { waitUntil: "domcontentloaded" });

        const section = page.locator(target.section);
        const cards = section.locator(target.card);
        await expect(section).toBeAttached();
        expect(await cards.count()).toBeGreaterThan(0);

        const layout = await cards.evaluateAll((elements) =>
          elements.map((element) => {
            const rect = element.getBoundingClientRect();
            const computed = getComputedStyle(element);

            return {
              background: computed.backgroundColor,
              borderRadius: Number.parseFloat(computed.borderRadius),
              borderWidth: Number.parseFloat(computed.borderTopWidth),
              boxShadow: computed.boxShadow,
              bottom: rect.bottom,
              center: rect.left + rect.width / 2,
              height: rect.height,
              left: rect.left,
              top: rect.top,
              width: rect.width,
            };
          }),
        );

        for (const card of layout) {
          expect(["rgb(255, 255, 255)", "rgb(245, 246, 249)"]).toContain(card.background);
          expect(card.borderRadius).toBeGreaterThanOrEqual(14);
          expect(card.borderWidth).toBe(1);
          expect(card.height).toBeGreaterThan(160);
          expect(card.left).toBeGreaterThanOrEqual(15);
          expect(card.width).toBeLessThanOrEqual(viewport.width - 30);
        }

        const isCarousel = target.carousel || viewport.width <= 1100;

        if (isCarousel) {
          const track = section.locator(
            target.carousel ? "[data-business-carousel]" : "[data-solution-carousel-track]",
          );
          const carousel = await track.evaluate((element) => {
            const computed = getComputedStyle(element);

            return {
              background: computed.backgroundColor,
              clientWidth: element.clientWidth,
              scrollSnapType: computed.scrollSnapType,
              scrollWidth: element.scrollWidth,
            };
          });

          if (target.carousel) {
            expect(carousel.background).toBe("rgb(248, 249, 252)");
          }
          expect(layout.every((card) => card.boxShadow === "none")).toBe(true);
          expect(
            Math.max(...layout.map((card) => card.height)) -
              Math.min(...layout.map((card) => card.height)),
            `${viewport.width}px ${target.route} carousel card height difference`,
          ).toBeLessThanOrEqual(2);
          expect(carousel.scrollWidth).toBeGreaterThan(carousel.clientWidth);
          expect(carousel.scrollSnapType).toContain("x");
          expect(
            Math.max(...layout.map((card) => card.top)) -
              Math.min(...layout.map((card) => card.top)),
          ).toBeLessThanOrEqual(1);

          const byLeft = [...layout].sort((a, b) => a.left - b.left);
          for (let index = 1; index < byLeft.length; index += 1) {
            expect(
              byLeft[index].left - (byLeft[index - 1].left + byLeft[index - 1].width),
            ).toBeGreaterThanOrEqual(15);
          }
        } else if (viewport.width <= 900) {
          expect(
            Math.max(...layout.map((card) => card.center)) -
              Math.min(...layout.map((card) => card.center)),
          ).toBeLessThanOrEqual(1);

          const byTop = [...layout].sort((a, b) => a.top - b.top);
          for (let index = 1; index < byTop.length; index += 1) {
            expect(byTop[index].top - byTop[index - 1].bottom).toBeGreaterThanOrEqual(11);
          }
        }

        const firstCard = cards.first();
        await firstCard.scrollIntoViewIfNeeded();
        const hierarchy = await Promise.all(
          [
            firstCard.locator(target.visual).first(),
            firstCard.locator("h3").first(),
            firstCard.locator(target.description).first(),
            firstCard.locator("dl").first(),
          ].map(async (locator) => {
            await expect(locator).toBeVisible();
            const box = await locator.boundingBox();
            return box?.y ?? 0;
          }),
        );
        expect(hierarchy).toEqual([...hierarchy].sort((a, b) => a - b));

        if (viewport.width <= 600 && "textOnlyVisual" in target && target.textOnlyVisual) {
          const textLabel = firstCard.locator(target.visual).first();
          const labelVisual = await textLabel.evaluate((element) => ({
            height: element.getBoundingClientRect().height,
            pseudoContent: getComputedStyle(element, "::before").content,
          }));

          expect(labelVisual.height).toBeLessThanOrEqual(40);
          expect(["none", "normal"]).toContain(labelVisual.pseudoContent);
        }

        const detailTerm = firstCard.locator("dt").first();
        await expect(detailTerm).toBeVisible();
        expect(await detailTerm.evaluate((element) => getComputedStyle(element).color)).not.toMatch(
          /^rgb\((40|41|47|48), (97|98|120), (230|231|237)\)$/,
        );

        if (isCarousel) {
          const moved = await section
            .locator(
              target.carousel ? "[data-business-carousel]" : "[data-solution-carousel-track]",
            )
            .evaluate((element) => {
              element.scrollLeft = Math.min(
                element.clientWidth,
                element.scrollWidth - element.clientWidth,
              );
              return element.scrollLeft;
            });
          expect(moved).toBeGreaterThan(0);
        }

        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          ),
        ).toBeLessThanOrEqual(1);
      }
    }
  }
});

test("business WHAT WE DO keeps its desktop vertical layout", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const target of targets.filter((item) => item.carousel)) {
    await page.goto(`/ko/${target.route}`, { waitUntil: "domcontentloaded" });

    const section = page.locator(target.section);
    const track = section.locator("[data-business-carousel]");
    const cards = section.locator(target.card);
    await expect(section.locator("[data-business-carousel-indicators]")).toBeHidden();
    const layout = await cards.evaluateAll((elements) =>
      elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { center: rect.left + rect.width / 2, top: rect.top };
      }),
    );
    const trackMetrics = await track.evaluate((element) => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }));

    expect(trackMetrics.scrollWidth).toBeLessThanOrEqual(trackMetrics.clientWidth + 1);
    expect(
      Math.max(...layout.map((card) => card.center)) -
        Math.min(...layout.map((card) => card.center)),
    ).toBeLessThanOrEqual(1);
    expect(layout.map((card) => card.top)).toEqual(
      [...layout].map((card) => card.top).sort((a, b) => a - b),
    );
  }
});

test("business card sliders use the compact tablet width", async ({ page }) => {
  for (const locale of ["ko", "en"]) {
    for (const route of ["business-ax", "business-embedded", "business-si"]) {
      await page.goto("/" + locale + "/" + route, { waitUntil: "domcontentloaded" });
      const track = page.locator("[data-business-carousel]");
      const firstCard = track.locator("[data-business-step]").first();

      for (const width of [1024, 768]) {
        await page.setViewportSize({ width, height: 900 });
        await expect(firstCard).toHaveCSS("width", "455px");
        expect(await track.evaluate((element) => element.scrollWidth)).toBeGreaterThan(
          await track.evaluate((element) => element.clientWidth),
        );
      }

      await page.setViewportSize({ width: 390, height: 844 });
      expect((await firstCard.boundingBox())!.width).toBeLessThan(455);
    }
  }
});

test("business carousel indicators follow horizontal card scrolling", async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const target of targets.filter((item) => item.carousel)) {
    await page.goto(`/ko/${target.route}`, { waitUntil: "domcontentloaded" });

    const section = page.locator(target.section);
    const track = section.locator("[data-business-carousel]");
    const activeDot = () =>
      section.locator("[data-business-carousel-indicators] [data-active='true']");

    await expect(section.locator("[data-business-carousel-indicators]")).toBeVisible();
    await expect(section.locator("[data-business-carousel-previous]")).toHaveCount(0);
    await expect(section.locator("[data-business-carousel-next]")).toHaveCount(0);
    await expect(activeDot()).toHaveCount(1);
    await expect(activeDot()).toHaveAttribute("data-index", "0");

    await track.evaluate((element) => {
      const card = element.querySelectorAll<HTMLElement>("[data-business-step]")[1];
      const left =
        card.getBoundingClientRect().left -
        element.getBoundingClientRect().left +
        element.scrollLeft;
      element.scrollTo({ left });
    });
    await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    await expect(activeDot()).toHaveAttribute("data-index", "1");
  }
});

test("solution card carousels stay active through tablet and keep their indicators in sync", async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const solutionTargets = targets.filter((item) => !item.carousel);

  for (const viewport of [
    { width: 390, height: 844 },
    { width: 768, height: 900 },
    { width: 1024, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    for (const target of solutionTargets) {
      await page.goto(`/ko/${target.route}`, { waitUntil: "domcontentloaded" });

      const section = page.locator(target.section);
      const carousel = section.locator("[data-solution-mobile-carousel]");
      const track = section.locator("[data-solution-carousel-track]");
      const indicator = carousel.locator("[data-progress]");

      await expect(carousel).toBeVisible();
      await expect(carousel.locator("button")).toHaveCount(0);
      await expect(indicator).toBeVisible();

      const maxScrollLeft = await track.evaluate(
        (element) => element.scrollWidth - element.clientWidth,
      );
      if (maxScrollLeft > 0) {
        const initialProgress = Number(await indicator.getAttribute("data-progress"));
        expect(initialProgress).toBeGreaterThan(0);
        expect(initialProgress).toBeLessThan(1);

        await track.evaluate((element) => {
          element.scrollTo({ left: element.scrollWidth - element.clientWidth });
        });
        await expect.poll(() => track.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
        await expect
          .poll(async () => Number(await indicator.getAttribute("data-progress")))
          .toBeGreaterThan(initialProgress);
      } else {
        await expect
          .poll(async () => Number(await indicator.getAttribute("data-progress")))
          .toBe(1);
      }
    }
  }

  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const target of solutionTargets) {
    await page.goto(`/ko/${target.route}`, { waitUntil: "domcontentloaded" });
    const section = page.locator(target.section);
    const track = section.locator("[data-solution-carousel-track]");

    await expect(section.locator("[data-solution-mobile-carousel] > div:last-child")).toBeHidden();
    await expect(track).toHaveCSS("scroll-snap-type", "none");
    await expect
      .poll(() => track.evaluate((element) => element.scrollWidth <= element.clientWidth + 1))
      .toBe(true);
  }
});

test("business card media keeps the desktop background token at every width", async ({ page }) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 1024, height: 900 },
    { width: 768, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);

    for (const target of targets.filter((item) => item.carousel)) {
      await page.goto(`/ko/${target.route}`, { waitUntil: "domcontentloaded" });

      const media = page
        .locator(target.section)
        .locator(target.card)
        .first()
        .locator(target.visual);
      await expect(media).toHaveCSS("background-color", "rgb(238, 242, 250)");
    }
  }
});
