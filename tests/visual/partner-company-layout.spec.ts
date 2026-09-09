import { expect, test, type Locator } from "@playwright/test";
import { expectSectionContains, preparePage } from "./helpers/locale-layout";

test("Qt framework and development tools use dense tablet grids and stack at 768px", async ({
  page,
}) => {
  test.setTimeout(90_000);

  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/license-qt`);

    const frameworkCards = page
      .locator("#qt-framework-title")
      .locator("xpath=ancestor::section[1]")
      .locator("article");
    const toolCards = page
      .locator("#qt-tools-title")
      .locator("xpath=ancestor::section[1]")
      .locator("article");

    await expect(frameworkCards).toHaveCount(2);
    await expect(toolCards).toHaveCount(3);

    await page.setViewportSize({ width: 1024, height: 900 });
    await page.waitForTimeout(200);

    const frameworkTablet = await frameworkCards.evaluateAll((cards) =>
      cards.map((card) => card.getBoundingClientRect().toJSON()),
    );
    expect(Math.abs(frameworkTablet[0].y - frameworkTablet[1].y)).toBeLessThanOrEqual(2);
    expect(frameworkTablet[0].x).toBeLessThan(frameworkTablet[1].x);

    const toolsTablet = await toolCards.evaluateAll((cards) =>
      cards.map((card) => card.getBoundingClientRect().toJSON()),
    );
    expect(
      Math.max(...toolsTablet.map((card) => card.y)) -
        Math.min(...toolsTablet.map((card) => card.y)),
    ).toBeLessThanOrEqual(2);
    expect(toolsTablet[0].x).toBeLessThan(toolsTablet[1].x);
    expect(toolsTablet[1].x).toBeLessThan(toolsTablet[2].x);

    const frameworkBreaks = frameworkCards.locator("p br");
    const partnershipSection = page
      .locator("#qt-support-title")
      .locator("xpath=ancestor::section[1]");
    const partnershipBreaks = partnershipSection.locator("article p br");
    for (const breaks of [frameworkBreaks, partnershipBreaks]) {
      expect(await breaks.count()).toBeGreaterThan(0);
      expect(
        (
          await breaks.evaluateAll((items) => items.map((item) => getComputedStyle(item).display))
        ).every((display) => display === "none"),
      ).toBe(true);
      expect(
        (
          await breaks.evaluateAll((items) =>
            items.map(
              (item) =>
                getComputedStyle(item.parentElement?.nextElementSibling ?? item, "::before")
                  .content,
            ),
          )
        ).every((content) => content === '" "'),
      ).toBe(true);
    }

    const partnershipButtons = partnershipSection.locator("article > a");
    await expect(partnershipButtons).toHaveCount(3);
    const buttonMetrics = await partnershipButtons.evaluateAll((items) =>
      items.map((item) => {
        const rect = item.getBoundingClientRect();
        return { height: rect.height, top: rect.top };
      }),
    );
    expect(
      Math.max(...buttonMetrics.map(({ height }) => height)) -
        Math.min(...buttonMetrics.map(({ height }) => height)),
    ).toBeLessThanOrEqual(1);
    expect(
      Math.max(...buttonMetrics.map(({ top }) => top)) -
        Math.min(...buttonMetrics.map(({ top }) => top)),
    ).toBeLessThanOrEqual(1);

    await page.setViewportSize({ width: 768, height: 900 });
    await page.waitForTimeout(200);

    for (const cards of [frameworkCards, toolCards]) {
      const stacked = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      for (let index = 1; index < stacked.length; index += 1) {
        expect(stacked[index - 1].y).toBeLessThan(stacked[index].y);
      }
    }

    for (const width of [1024, 768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(1);
    }
  }
});

test("ProtoPie technology and industries use 2x2 tablet grids and stack at 768px", async ({
  page,
}) => {
  test.setTimeout(90_000);

  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/license-protopie`);

    const technologySection = page
      .locator("#protopie-technology-title")
      .locator("xpath=ancestor::section[1]");
    const industrySection = page
      .locator("#protopie-industries-title")
      .locator("xpath=ancestor::section[1]");
    const technologyCards = technologySection.locator("[class*='technologyGrid'] article");
    const industryCards = industrySection.locator("[class*='industryGrid'] article");

    await expect(technologyCards).toHaveCount(4);
    await expect(industryCards).toHaveCount(4);

    await page.setViewportSize({ width: 1024, height: 900 });
    await page.waitForTimeout(200);

    for (const cards of [technologyCards, industryCards]) {
      const tabletBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      expect(Math.abs(tabletBoxes[0].y - tabletBoxes[1].y)).toBeLessThanOrEqual(2);
      expect(Math.abs(tabletBoxes[2].y - tabletBoxes[3].y)).toBeLessThanOrEqual(2);
      expect(tabletBoxes[0].x).toBeLessThan(tabletBoxes[1].x);
      expect(tabletBoxes[0].y).toBeLessThan(tabletBoxes[2].y);
    }

    const technologyImage = technologySection.locator("[class*='technologyImage']");
    const [imageBox, firstCardBox] = await Promise.all([
      technologyImage.boundingBox(),
      technologyCards.first().boundingBox(),
    ]);
    expect(imageBox).not.toBeNull();
    expect(firstCardBox).not.toBeNull();
    expect(imageBox!.y + imageBox!.height).toBeLessThanOrEqual(firstCardBox!.y);

    await page.setViewportSize({ width: 768, height: 900 });
    await page.waitForTimeout(200);

    for (const cards of [technologyCards, industryCards]) {
      const mobileBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      for (let index = 1; index < mobileBoxes.length; index += 1) {
        expect(mobileBoxes[index - 1].y).toBeLessThan(mobileBoxes[index].y);
      }
    }

    const descriptionBreaks = industryCards.locator("p br");
    await expect(descriptionBreaks).toHaveCount(4);
    await expectBreakVisibility(descriptionBreaks, true);
    const continuationSpacing = await industryCards
      .locator("p > span + span")
      .evaluateAll((spans) => spans.map((span) => getComputedStyle(span, "::before").content));
    expect(continuationSpacing.every((content) => content === '" "')).toBe(true);
    await industrySection.screenshot({
      path: `tmp/visual-qa/protopie-industries-${locale}-768.png`,
    });

    for (const width of [1440, 1024, 768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);
    }
  }
});

test("English partner application cards preserve equal heights and 40px bottoms", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  const groups = [
    { route: "/en/license-toradex", headingId: "#toradex-why-title", count: 6 },
    { route: "/en/license-visualon", headingId: "#visualon-applications-title", count: 3 },
    { route: "/en/license-tuxera", headingId: "#tuxera-applications-title", count: 3 },
    { route: "/en/license-telit", headingId: "#telit-applications-title", count: 3 },
  ] as const;

  for (const group of groups) {
    await preparePage(page, group.route);
    const section = page.locator(group.headingId).locator("xpath=ancestor::section[1]");
    const cards = section.locator("article");
    await expect(cards).toHaveCount(group.count);
    const heights = await cards.evaluateAll((items) =>
      items.map((item) => item.getBoundingClientRect().height),
    );
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(1);
    await section.screenshot({
      path: `tmp/visual-qa/${group.route.slice(4)}-applications.png`,
    });
    for (const card of await cards.all()) {
      await expect(card).toHaveCSS("padding-bottom", "40px");
      const bottomGap = await card.evaluate((element) => {
        const description = element.querySelector(":scope > p");
        const range = document.createRange();
        range.selectNodeContents(description!);
        const textRects = Array.from(range.getClientRects()).filter((rect) => rect.height > 0);
        const lastTextBottom = Math.max(...textRects.map((rect) => rect.bottom));
        return element.getBoundingClientRect().bottom - lastTextBottom;
      });
      expect(bottomGap).toBeGreaterThanOrEqual(39.5);
    }
    await expectSectionContains(section, cards.last());
  }
});
test("English ProtoPie cards preserve equal heights and 40px bottoms", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/license-protopie");
  const section = page.locator("#protopie-technology-title").locator("xpath=ancestor::section[1]");
  const cards = section.locator("article");
  await expect(cards).toHaveCount(4);
  const heights = await cards.evaluateAll((items) =>
    items.map((item) => item.getBoundingClientRect().height),
  );
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(1);
  for (const card of await cards.all()) {
    await expect(card).toHaveCSS("padding-bottom", "40px");
    const bottomGap = await card.evaluate((element) => {
      const description = element.querySelector(":scope > p");
      const range = document.createRange();
      range.selectNodeContents(description!);
      const textRects = Array.from(range.getClientRects()).filter((rect) => rect.height > 0);
      const lastTextBottom = Math.max(...textRects.map((rect) => rect.bottom));
      return element.getBoundingClientRect().bottom - lastTextBottom;
    });
    expect(bottomGap).toBeGreaterThanOrEqual(39.5);
  }
  await expectSectionContains(section, cards.last());
  await section.screenshot({ path: "tmp/visual-qa/en-license-protopie-technology.png" });
});

test("English About centers the second and third vision descriptions", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/about");
  const vision = page.locator("#about-vision-title").locator("xpath=ancestor::section[1]");

  const scenes = [
    {
      button: "View Vision 2030",
      description:
        "We will grow into an AI convergence company that connects industrial technology with the work people do.",
    },
    {
      button: "View Mission",
      description:
        "Customer satisfaction, shareholder value, employee happiness — we build that growth together.",
    },
  ] as const;
  for (const [index, scene] of scenes.entries()) {
    await vision.getByRole("button", { name: scene.button }).click();
    const description = vision.getByText(scene.description, { exact: true });
    await expect(description).toBeVisible();
    await expect(description).toHaveCSS("text-align", "center");
    await expect(description).toHaveCSS("white-space", "normal");
    const metrics = await description.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const elementRect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        height: elementRect.height,
        lineHeight: Number.parseFloat(style.lineHeight),
        center: elementRect.left + elementRect.width / 2,
        lineCenters: Array.from(range.getClientRects())
          .filter((rect) => rect.width > 0)
          .map((rect) => rect.left + rect.width / 2),
      };
    });
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1);
    expect(metrics.height).toBeGreaterThan(metrics.lineHeight * 1.5);
    for (const center of metrics.lineCenters) {
      expect(Math.abs(center - metrics.center)).toBeLessThanOrEqual(1);
    }
    await vision.screenshot({ path: `tmp/visual-qa/en-about-vision-${index + 2}.png` });
  }
});

test("About core values use a tablet row and Korean Mission breaks after the dash", async ({
  page,
}) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const locale of ["ko", "en"] as const) {
    await page.setViewportSize({ width: 1024, height: 900 });
    await preparePage(page, `/${locale}/about`);
    const valueCards = page
      .locator("#about-values-title")
      .locator("xpath=ancestor::section[1]")
      .locator("article");
    await expect(valueCards).toHaveCount(3);

    const tabletCards = await valueCards.evaluateAll((cards) =>
      cards.map((card) => card.getBoundingClientRect().toJSON()),
    );
    expect(
      Math.max(...tabletCards.map((card) => card.y)) -
        Math.min(...tabletCards.map((card) => card.y)),
    ).toBeLessThanOrEqual(2);
    expect(tabletCards[0].x).toBeLessThan(tabletCards[1].x);
    expect(tabletCards[1].x).toBeLessThan(tabletCards[2].x);

    await page.setViewportSize({ width: 768, height: 900 });
    await page.waitForTimeout(200);
    const mobileCards = await valueCards.evaluateAll((cards) =>
      cards.map((card) => card.getBoundingClientRect().toJSON()),
    );
    for (let index = 1; index < mobileCards.length; index += 1) {
      expect(mobileCards[index - 1].y).toBeLessThan(mobileCards[index].y);
    }
  }

  for (const width of [1024, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await preparePage(page, "/ko/about");
    const vision = page.locator("#about-vision-title").locator("xpath=ancestor::section[1]");
    await vision.getByRole("button", { name: "미션 보기" }).click();
    const description = vision.locator("p[class*='description']");
    await expect(description).toBeVisible();
    const lines = await description.evaluate((element) => {
      const grouped = new Map<number, string>();
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();

      while (node) {
        const text = node.textContent ?? "";
        for (let index = 0; index < text.length; index += 1) {
          const range = document.createRange();
          range.setStart(node, index);
          range.setEnd(node, index + 1);
          const rect = range.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            const top = Math.round(rect.top);
            grouped.set(top, `${grouped.get(top) ?? ""}${text[index]}`);
          }
        }
        node = walker.nextNode();
      }

      return Array.from(grouped.values()).map((line) => line.trim());
    });
    expect(lines).toEqual([
      "고객의 만족, 주주의 가치, 임직원의 행복 —",
      "그 성장을 함께 만들어갑니다.",
    ]);
  }
});

test("Telit Cinterion applications section renders cleanly across viewports and locales", async ({
  page,
}) => {
  test.setTimeout(90_000);
  for (const width of [1440, 1024, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });

    for (const locale of ["ko", "en"] as const) {
      await preparePage(page, `/${locale}/license-telit`);
      const section = page
        .locator("#telit-applications-title")
        .locator("xpath=ancestor::section[1]");
      const cards = section.locator("article");
      await expect(cards).toHaveCount(3);

      const cardBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      if (width === 1024) {
        expect(
          Math.max(...cardBoxes.map((card) => card.y)) -
            Math.min(...cardBoxes.map((card) => card.y)),
        ).toBeLessThanOrEqual(2);
        expect(cardBoxes[0].x).toBeLessThan(cardBoxes[1].x);
        expect(cardBoxes[1].x).toBeLessThan(cardBoxes[2].x);
      } else if (width <= 768) {
        expect(cardBoxes[0].y).toBeLessThan(cardBoxes[1].y);
        expect(cardBoxes[1].y).toBeLessThan(cardBoxes[2].y);
      }

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      await expectSectionContains(section, cards.last());

      if (width === 1440 && locale === "en") {
        for (const card of await cards.all()) {
          await expect(card).toHaveCSS("padding-bottom", "40px");
          const bottomGap = await card.evaluate((element) => {
            const description = element.querySelector(":scope > p");
            const range = document.createRange();
            range.selectNodeContents(description!);
            const textRects = Array.from(range.getClientRects()).filter((rect) => rect.height > 0);
            const lastTextBottom = Math.max(...textRects.map((rect) => rect.bottom));
            return element.getBoundingClientRect().bottom - lastTextBottom;
          });
          expect(bottomGap).toBeGreaterThanOrEqual(39.5);
        }
      }

      await section.screenshot({
        path: `tmp/visual-qa/license-telit-${locale}-${width}.png`,
      });
    }
  }
});

test("Toradex benefits cards preserve equal heights and 40px bottoms", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/license-toradex");
  const section = page.locator("#toradex-benefits-title").locator("xpath=ancestor::section[1]");
  const cards = section.locator("[class*='benefitGrid'] article");
  await expect(cards).toHaveCount(4);

  const heights = await cards.evaluateAll((items) =>
    items.map((item) => item.getBoundingClientRect().height),
  );
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(1);

  for (const card of await cards.all()) {
    await expect(card).toHaveCSS("padding-bottom", "40px");
    const bottomGap = await card.evaluate((element) => {
      const description = element.querySelector(":scope p");
      const range = document.createRange();
      range.selectNodeContents(description!);
      const textRects = Array.from(range.getClientRects()).filter((rect) => rect.height > 0);
      const lastTextBottom = Math.max(...textRects.map((rect) => rect.bottom));
      return element.getBoundingClientRect().bottom - lastTextBottom;
    });
    expect(bottomGap).toBeGreaterThanOrEqual(39.5);
  }

  await expectSectionContains(section, cards.last());
  await section.screenshot({ path: "tmp/visual-qa/en-toradex-benefits.png" });
});

for (const width of [1440, 1024, 768, 390]) {
  for (const locale of ["ko", "en"] as const) {
    test(`Toradex benefits section renders cleanly at ${width}px (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/license-toradex`);
      const section = page.locator("#toradex-benefits-title").locator("xpath=ancestor::section[1]");
      const cards = section.locator("[class*='benefitGrid'] article");
      await expect(cards).toHaveCount(4);

      const cardBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      if (width === 1024) {
        expect(Math.abs(cardBoxes[0].y - cardBoxes[1].y)).toBeLessThanOrEqual(2);
        expect(Math.abs(cardBoxes[2].y - cardBoxes[3].y)).toBeLessThanOrEqual(2);
        expect(cardBoxes[0].x).toBeLessThan(cardBoxes[1].x);
        expect(cardBoxes[0].y).toBeLessThan(cardBoxes[2].y);
      } else if (width <= 768) {
        for (let index = 1; index < cardBoxes.length; index += 1) {
          expect(cardBoxes[index - 1].y).toBeLessThan(cardBoxes[index].y);
        }
      }

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      await expectSectionContains(section, cards.last());

      await section.screenshot({
        path: `tmp/visual-qa/toradex-benefits-${locale}-${width}.png`,
      });
    });
  }
}

for (const width of [1440, 1024, 768, 390]) {
  for (const locale of ["ko", "en"] as const) {
    test(`Toradex why section renders cleanly at ${width}px (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/license-toradex`);
      const section = page.locator("#toradex-why-title").locator("xpath=ancestor::section[1]");
      const cards = section.locator("[class*='whyGrid'] article");
      await expect(cards).toHaveCount(6);

      const cardBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      if (width === 1024) {
        for (let index = 0; index < cardBoxes.length; index += 2) {
          expect(Math.abs(cardBoxes[index].y - cardBoxes[index + 1].y)).toBeLessThanOrEqual(2);
          expect(cardBoxes[index].x).toBeLessThan(cardBoxes[index + 1].x);
          if (index >= 2) {
            expect(cardBoxes[index - 2].y).toBeLessThan(cardBoxes[index].y);
          }
        }
      } else if (width <= 768) {
        for (let index = 1; index < cardBoxes.length; index += 1) {
          expect(cardBoxes[index - 1].y).toBeLessThan(cardBoxes[index].y);
        }
      }

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      await expectSectionContains(section, cards.last());

      await section.screenshot({
        path: `tmp/visual-qa/toradex-why-${locale}-${width}.png`,
      });
    });
  }
}

for (const width of [1440, 1024, 768, 390]) {
  for (const locale of ["ko", "en"] as const) {
    test(`VisualOn products section renders cleanly at ${width}px (${locale})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/license-visualon`);
      const section = page
        .locator("#visualon-products-title")
        .locator("xpath=ancestor::section[1]");
      const cards = section.locator("[class*='productCards'] article");
      await expect(cards).toHaveCount(4);

      const cardBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      if (width === 1024) {
        expect(Math.abs(cardBoxes[0].y - cardBoxes[1].y)).toBeLessThanOrEqual(2);
        expect(Math.abs(cardBoxes[2].y - cardBoxes[3].y)).toBeLessThanOrEqual(2);
        expect(cardBoxes[0].x).toBeLessThan(cardBoxes[1].x);
        expect(cardBoxes[0].y).toBeLessThan(cardBoxes[2].y);
      } else if (width <= 768) {
        for (let index = 1; index < cardBoxes.length; index += 1) {
          expect(cardBoxes[index - 1].y).toBeLessThan(cardBoxes[index].y);
        }
      }

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      if (locale === "en") {
        for (const card of await cards.all()) {
          const descBrCount = await card.locator(":scope > div > p br").count();
          expect(descBrCount).toBe(0);

          const metrics = await card.evaluate((element) => ({
            scrollHeight: element.scrollHeight,
            clientHeight: element.clientHeight,
          }));
          expect(metrics.scrollHeight).toBeLessThanOrEqual(metrics.clientHeight + 1);
        }
      }

      await section.screenshot({
        path: `tmp/visual-qa/visualon-products-${locale}-${width}.png`,
      });
    });
  }
}

for (const width of [1440, 1024, 768, 390]) {
  for (const locale of ["ko", "en"] as const) {
    test(`VisualOn applications section renders cleanly at ${width}px (${locale})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/license-visualon`);
      const section = page
        .locator("#visualon-applications-title")
        .locator("xpath=ancestor::section[1]");
      const cards = section.locator("[class*='applicationGrid'] article");
      await expect(cards).toHaveCount(3);

      const cardBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      if (width === 1024) {
        expect(
          Math.max(...cardBoxes.map((card) => card.y)) -
            Math.min(...cardBoxes.map((card) => card.y)),
        ).toBeLessThanOrEqual(2);
        expect(cardBoxes[0].x).toBeLessThan(cardBoxes[1].x);
        expect(cardBoxes[1].x).toBeLessThan(cardBoxes[2].x);
      } else if (width <= 768) {
        expect(cardBoxes[0].y).toBeLessThan(cardBoxes[1].y);
        expect(cardBoxes[1].y).toBeLessThan(cardBoxes[2].y);
      }

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      if (locale === "en") {
        for (const card of await cards.all()) {
          const descBrCount = await card.locator(":scope > p br").count();
          expect(descBrCount).toBe(0);

          const h3Align = await card.locator(":scope > h3").evaluate((el) => {
            return window.getComputedStyle(el).textAlign;
          });
          expect(["left", "start"]).toContain(h3Align);
        }
      }

      await section.screenshot({
        path: `tmp/visual-qa/visualon-applications-${locale}-${width}.png`,
      });
    });
  }
}

for (const width of [1440, 1024, 768, 390]) {
  for (const locale of ["ko", "en"] as const) {
    test(`Tuxera products section renders cleanly at ${width}px (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/license-tuxera`);
      const section = page.locator("#tuxera-products-title").locator("xpath=ancestor::section[1]");
      const cards = section.locator("[class*='productCards'] article");
      await expect(cards).toHaveCount(5);

      const cardBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      if (width === 1024) {
        expect(Math.abs(cardBoxes[0].y - cardBoxes[1].y)).toBeLessThanOrEqual(2);
        expect(Math.abs(cardBoxes[2].y - cardBoxes[3].y)).toBeLessThanOrEqual(2);
        expect(cardBoxes[0].x).toBeLessThan(cardBoxes[1].x);
        expect(cardBoxes[0].y).toBeLessThan(cardBoxes[2].y);
        expect(cardBoxes[2].y).toBeLessThan(cardBoxes[4].y);
      } else if (width <= 768) {
        for (let index = 1; index < cardBoxes.length; index += 1) {
          expect(cardBoxes[index - 1].y).toBeLessThan(cardBoxes[index].y);
        }
      }

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      await expectSectionContains(section, cards.last());
      await section.screenshot({
        path: `tmp/visual-qa/tuxera-products-${locale}-${width}.png`,
      });
    });
  }
}

for (const width of [1440, 1024, 768, 390]) {
  for (const locale of ["ko", "en"] as const) {
    test(`Tuxera applications section renders cleanly at ${width}px (${locale})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/license-tuxera`);
      const section = page
        .locator("#tuxera-applications-title")
        .locator("xpath=ancestor::section[1]");
      const cards = section.locator("[class*='applicationGrid'] article");
      await expect(cards).toHaveCount(3);

      const cardBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      if (width === 1024) {
        expect(
          Math.max(...cardBoxes.map((card) => card.y)) -
            Math.min(...cardBoxes.map((card) => card.y)),
        ).toBeLessThanOrEqual(2);
        expect(cardBoxes[0].x).toBeLessThan(cardBoxes[1].x);
        expect(cardBoxes[1].x).toBeLessThan(cardBoxes[2].x);
      } else if (width <= 768) {
        expect(cardBoxes[0].y).toBeLessThan(cardBoxes[1].y);
        expect(cardBoxes[1].y).toBeLessThan(cardBoxes[2].y);
      }

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      if (locale === "en") {
        for (const card of await cards.all()) {
          const descBrCount = await card.locator(":scope > p br").count();
          expect(descBrCount).toBe(0);

          const h3Align = await card.locator(":scope > h3").evaluate((el) => {
            return window.getComputedStyle(el).textAlign;
          });
          expect(["left", "start"]).toContain(h3Align);
        }
      }

      await section.screenshot({
        path: `tmp/visual-qa/tuxera-applications-${locale}-${width}.png`,
      });
    });
  }
}

for (const width of [1440, 1024, 768, 390]) {
  for (const locale of ["ko", "en"] as const) {
    test(`About hero renders cleanly at ${width}px (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/about`);
      const hero = page.locator("#about-hero-title").locator("xpath=ancestor::section[1]");
      await expect(hero).toBeVisible();

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      await hero.screenshot({
        path: `tmp/visual-qa/about-hero-${locale}-${width}.png`,
      });
    });

    test(`About greeting renders cleanly at ${width}px (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/about`);
      const greeting = page.locator("#about-greeting-title").locator("xpath=ancestor::section[1]");
      await expect(greeting).toBeVisible();

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      if (width >= 768) {
        const h3Lines = await page
          .locator("section[aria-labelledby='about-greeting-title'] h3")
          .evaluate((el) => {
            const range = document.createRange();
            range.selectNodeContents(el);
            return range.getClientRects().length;
          });
        expect(h3Lines).toBe(1);
      }

      await greeting.screenshot({
        path: `tmp/visual-qa/about-greeting-${locale}-${width}.png`,
      });
    });

    test(`History timeline renders cleanly at ${width}px (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/company`);
      const timeline = page.locator("#history-title").locator("xpath=ancestor::section[1]");
      await expect(timeline).toBeVisible();

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      const items = timeline.locator("li");
      const count = await items.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const align = await items.nth(i).evaluate((el) => window.getComputedStyle(el).textAlign);
        expect(["left", "start"]).toContain(align);
      }

      await timeline.screenshot({
        path: `tmp/visual-qa/history-timeline-${locale}-${width}.png`,
      });
    });

    test(`References cards render cleanly at ${width}px (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await preparePage(page, `/${locale}/references`);
      const section = page.locator("#references-cases-title").locator("xpath=ancestor::section[1]");
      await expect(section).toBeVisible();

      const overflow = await page.evaluate(() => ({
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth + 1);

      const cards = section.locator("article");
      const count = await cards.count();
      expect(count).toBeGreaterThan(0);

      const cardBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      if (width === 1024) {
        for (let index = 0; index + 1 < cardBoxes.length; index += 2) {
          expect(Math.abs(cardBoxes[index].y - cardBoxes[index + 1].y)).toBeLessThanOrEqual(2);
          expect(cardBoxes[index].x).toBeLessThan(cardBoxes[index + 1].x);
          if (index >= 2) {
            expect(cardBoxes[index - 2].y).toBeLessThan(cardBoxes[index].y);
          }
        }
      } else if (width <= 768) {
        for (let index = 1; index < cardBoxes.length; index += 1) {
          expect(cardBoxes[index - 1].y).toBeLessThan(cardBoxes[index].y);
        }
      }

      for (let i = 0; i < count; i++) {
        const card = cards.nth(i);
        const h3Align = await card
          .locator("h3")
          .evaluate((el) => window.getComputedStyle(el).textAlign);
        expect(["left", "start"]).toContain(h3Align);

        const pAlign = await card
          .locator("p")
          .evaluate((el) => window.getComputedStyle(el).textAlign);
        expect(["left", "start"]).toContain(pAlign);

        const dts = card.locator("dt");
        const dtCount = await dts.count();
        for (let j = 0; j < dtCount; j++) {
          const dtAlign = await dts.nth(j).evaluate((el) => window.getComputedStyle(el).textAlign);
          expect(["left", "start"]).toContain(dtAlign);
        }

        const dds = card.locator("dd");
        const ddCount = await dds.count();
        for (let j = 0; j < ddCount; j++) {
          const ddAlign = await dds.nth(j).evaluate((el) => window.getComputedStyle(el).textAlign);
          expect(["left", "start"]).toContain(ddAlign);
        }
      }

      await section.screenshot({
        path: `tmp/visual-qa/references-cards-${locale}-${width}.png`,
      });

      const moreButton = page.locator("button", { hasText: /View more|더보기/i });
      if (await moreButton.isVisible()) {
        await moreButton.click();
        const daeguCard = page.locator("article", { hasText: /Daegu senior|대구 어르신/i });
        if (await daeguCard.isVisible()) {
          await daeguCard.screenshot({
            path: `tmp/visual-qa/references-daegu-card-${locale}-${width}.png`,
          });
        }
      }
    });
  }
}

async function expectBreakVisibility(breaks: Locator, hidden: boolean) {
  const displays = await breaks.evaluateAll((elements) =>
    elements.map((element) => window.getComputedStyle(element).display),
  );
  if (!hidden) expect(displays.length).toBeGreaterThan(0);
  expect(displays.every((display) => (display === "none") === hidden)).toBe(true);
}

test("Telit Cinterion cards preserve word spacing around responsive line breaks", async ({
  page,
}) => {
  test.setTimeout(90_000);

  for (const locale of ["ko", "en"] as const) {
    await page.setViewportSize({ width: 1024, height: 900 });
    await preparePage(page, `/${locale}/license-telit`);

    const cardsFor = (headingId: string) =>
      page.locator(headingId).locator("xpath=ancestor::section[1]").locator("article");
    const moduleCards = cardsFor("#telit-modules-title");
    const applicationCards = cardsFor("#telit-applications-title");

    await expectBreakVisibility(moduleCards.locator("br"), true);
    await expectBreakVisibility(applicationCards.locator("br"), true);

    if (locale === "ko") {
      await expect(moduleCards.nth(0).locator("p")).toContainText("SL Agent, SIM Access");
      await expect(moduleCards.nth(2).locator("p")).toContainText("제품과 적용");
      await expect(applicationCards.nth(0).locator("p")).toContainText("셀룰러망으로 수집하는");
    } else {
      await expect(moduleCards.nth(0).locator("p")).toContainText("Profile — what");
      await expect(moduleCards.nth(2).locator("p")).toContainText("by model and");
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await expectBreakVisibility(moduleCards.locator("br"), false);
    if (locale === "ko") {
      await expectBreakVisibility(applicationCards.locator("br"), false);
    }
  }
});
