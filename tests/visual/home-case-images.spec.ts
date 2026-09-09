import { expect, test } from "@playwright/test";

const expectedImages = [
  "case-smart-optimizer",
  "case-paper-ai-ot",
  "case-ev-platform",
  "case-carplay-android-auto",
  "case-finance-si",
  "case-thinq-cloud",
] as const;

for (const locale of ["ko", "en"] as const) {
  test(`main build-case images match Figma order in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(`/${locale}/index`);
    const cards = page.locator("[data-cases-section] a:has(ul)").filter({ visible: true });
    await expect(cards).toHaveCount(12);

    const metrics = await cards.evaluateAll((items) =>
      items.slice(0, 6).map((card) => {
        const visual = card.firstElementChild as HTMLElement;
        const image = visual.querySelector("img")!;
        const rect = visual.getBoundingClientRect();
        return {
          src: image.getAttribute("src"),
          width: rect.width,
          height: rect.height,
          objectFit: getComputedStyle(image).objectFit,
          overflow: getComputedStyle(visual).overflow,
        };
      }),
    );

    expectedImages.forEach((name, index) => {
      expect(metrics[index]!.src).toContain(name);
    });
    expect(metrics.every(({ width }) => Math.abs(width - 480) <= 1)).toBe(true);
    expect(metrics.every(({ height }) => Math.abs(height - 260) <= 1)).toBe(true);
    expect(metrics.every(({ objectFit }) => objectFit === "cover")).toBe(true);
    expect(metrics.every(({ overflow }) => overflow === "hidden")).toBe(true);
  });
}

test("main build-case desktop layout matches the Figma frame", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1287 });
  await page.goto("/ko/index", { waitUntil: "networkidle" });

  const section = page.locator("[data-cases-section]");
  const sectionTop = await section.evaluate((element) => (element as HTMLElement).offsetTop);
  await page.evaluate((scrollTop) => window.scrollTo(0, scrollTop), sectionTop + 1000);
  await expect(section).toHaveAttribute("data-expanded", "");
  await page.waitForTimeout(1_000);
  await page.locator("[data-cases-panel]").screenshot({ path: "tmp/cases-panel-result.png" });

  const metrics = await section.evaluate((element) => {
    const panel = element.querySelector<HTMLElement>("[data-cases-panel]")!;
    const cards = Array.from(element.querySelectorAll<HTMLElement>("a:has(ul)")).slice(0, 6);
    const track = cards[0]!.parentElement!.parentElement as HTMLElement;
    const head = panel.querySelector<HTMLElement>("h2")!.parentElement!;
    const more = panel.querySelector<HTMLElement>(":scope > a")!;
    track.style.animation = "none";

    return {
      panelBackground: getComputedStyle(panel).backgroundColor,
      headDisplay: getComputedStyle(head).display,
      moreDisplay: getComputedStyle(more).display,
      pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      cards: cards.map((card) => {
        const rect = card.getBoundingClientRect();
        const visual = card.firstElementChild as HTMLElement;
        const title = card.querySelector<HTMLElement>("h3")!;
        const description = card.querySelector<HTMLElement>("p")!;
        const list = card.querySelector<HTMLElement>("ul")!;

        return {
          x: rect.x,
          y: rect.y,
          width: rect.width,
          height: rect.height,
          visualRadius: getComputedStyle(visual).borderRadius,
          titleY: title.getBoundingClientRect().y - rect.y,
          descriptionY: description.getBoundingClientRect().y - rect.y,
          listY: list.getBoundingClientRect().y - rect.y,
          padding: getComputedStyle(card).padding,
          titleColor: getComputedStyle(title).color,
          descriptionColor: getComputedStyle(description).color,
          listColor: getComputedStyle(list).color,
          accent: getComputedStyle(card).getPropertyValue("--case-accent").trim(),
        };
      }),
    };
  });

  expect(metrics.panelBackground).toBe("rgb(36, 100, 233)");
  expect(metrics.headDisplay).not.toBe("none");
  expect(metrics.moreDisplay).not.toBe("none");
  expect(metrics.pageOverflow).toBeLessThanOrEqual(1);

  const expectedAccents = ["#2861e6", "#844dfd", "#05b104", "#222222", "#222222", "#222222"];
  metrics.cards.forEach((card, index) => {
    expect(Math.abs(card.x - (320 + index * 570))).toBeLessThanOrEqual(1);
    expect(Math.abs(card.y - 339)).toBeLessThanOrEqual(1);
    expect(card.width).toBe(540);
    expect(card.height).toBe(585);
    expect(card.visualRadius).toBe("8px");
    expect(card.titleY).toBe(320);
    expect(card.descriptionY).toBe(367);
    expect(card.listY).toBe(463);
    expect(card.padding).toBe("30px 30px 50px");
    expect(card.titleColor).toBe("rgb(34, 34, 34)");
    expect(card.descriptionColor).toBe("rgb(34, 34, 34)");
    expect(card.listColor).toBe("rgb(34, 34, 34)");
    expect(card.accent).toBe(expectedAccents[index]);
  });
});

test("main build-case images stay clipped on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ko/index");
  const cards = page.locator("[data-cases-section] a:has(ul)");
  const metrics = await cards.evaluateAll((items) =>
    items.slice(0, 6).map((card) => {
      const visual = card.firstElementChild as HTMLElement;
      const image = visual.querySelector("img")!;
      const rect = visual.getBoundingClientRect();
      return {
        visualWidth: rect.width,
        imageWidth: image.getBoundingClientRect().width,
        height: rect.height,
        overflow: getComputedStyle(visual).overflow,
      };
    }),
  );

  expect(metrics.every(({ height }) => Math.abs(height - 180) <= 1)).toBe(true);
  expect(
    metrics.every(({ visualWidth, imageWidth }) => Math.abs(visualWidth - imageWidth) <= 1),
  ).toBe(true);
  expect(metrics.every(({ overflow }) => overflow === "hidden")).toBe(true);
});

for (const viewport of [
  { name: "tablet", width: 768, height: 1024, descriptionHeight: 72 },
  { name: "mobile", width: 390, height: 844, descriptionHeight: 96 },
] as const) {
  test(`English build-case ${viewport.name} cards align checklists to the first card`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/en/index", { waitUntil: "networkidle" });

    const cards = page.locator("[data-cases-section] [data-case-row]:first-child a:has(ul)");
    await expect(cards).toHaveCount(6);
    const metrics = await cards.evaluateAll((items) =>
      items.map((card) => {
        const cardRect = card.getBoundingClientRect();
        const description = card.querySelector<HTMLElement>("p")!;
        const list = card.querySelector<HTMLElement>("ul")!;
        return {
          descriptionHeight: description.getBoundingClientRect().height,
          listTop: list.getBoundingClientRect().top - cardRect.top,
        };
      }),
    );

    expect(
      metrics.every(({ descriptionHeight }) => descriptionHeight >= viewport.descriptionHeight),
    ).toBe(true);
    expect(
      Math.max(...metrics.map(({ listTop }) => listTop)) -
        Math.min(...metrics.map(({ listTop }) => listTop)),
    ).toBeLessThanOrEqual(1);
  });
}
test("English build-case cards keep aligned lists and bottom space", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/index", { waitUntil: "networkidle" });

  const section = page.locator("[data-cases-section]");
  const sectionTop = await section.evaluate((element) => (element as HTMLElement).offsetTop);
  await page.evaluate((scrollTop) => window.scrollTo(0, scrollTop), sectionTop + 1000);
  await expect(section).toHaveAttribute("data-expanded", "");
  await page.waitForTimeout(1_000);

  const metrics = await section.evaluate((element) => {
    const panel = element.querySelector<HTMLElement>("[data-cases-panel]")!;
    const head = panel.querySelector<HTMLElement>("h2")!.parentElement!;
    const description = head.querySelector<HTMLElement>("p")!;
    const cards = Array.from(element.querySelectorAll<HTMLElement>("a:has(ul)")).slice(0, 6);
    const track = cards[0]!.parentElement!.parentElement as HTMLElement;
    const more = panel.querySelector<HTMLElement>(":scope > a")!;
    track.style.animation = "none";

    const firstCardTop = cards[0]!.getBoundingClientRect().top;
    const firstCardBottom = cards[0]!.getBoundingClientRect().bottom;
    return {
      descriptionGap: firstCardTop - description.getBoundingClientRect().bottom,
      listOffsets: cards.map((card) => {
        const cardRect = card.getBoundingClientRect();
        return card.querySelector<HTMLElement>("ul")!.getBoundingClientRect().top - cardRect.top;
      }),
      bottomGaps: cards.map((card) => {
        const cardRect = card.getBoundingClientRect();
        return (
          cardRect.bottom - card.querySelector<HTMLElement>("ul")!.getBoundingClientRect().bottom
        );
      }),
      cardHeights: cards.map((card) => card.getBoundingClientRect().height),
      buttonGap: more.getBoundingClientRect().top - firstCardBottom,
      panelBottomGap: panel.getBoundingClientRect().bottom - more.getBoundingClientRect().bottom,
      pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });

  expect(metrics.descriptionGap).toBeGreaterThanOrEqual(48);
  expect(Math.max(...metrics.listOffsets) - Math.min(...metrics.listOffsets)).toBeLessThanOrEqual(
    1,
  );
  expect(metrics.bottomGaps.every((gap) => gap >= 49)).toBe(true);
  expect(metrics.cardHeights.every((height) => Math.abs(height - 690) <= 1)).toBe(true);
  expect(metrics.buttonGap).toBeGreaterThanOrEqual(99);
  expect(metrics.panelBottomGap).toBeGreaterThanOrEqual(149);
  expect(metrics.pageOverflow).toBeLessThanOrEqual(1);
});
