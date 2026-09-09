import { expect, test } from "@playwright/test";
import { expectSectionContains, preparePage } from "./helpers/locale-layout";

test("1024px Cubeon preserves its platform break and QData card titles align left", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await preparePage(page, "/en/solution-cubeon");

  const cubeonIntro = page.locator("#cubeon-intro-title").locator("xpath=ancestor::header[1]");
  const descriptionLines = cubeonIntro.locator("[class*='headingDescription'] > span");
  await expect(descriptionLines).toHaveCount(2);
  await expect(descriptionLines.nth(0)).toHaveText(
    "Connect data, AI, and operational execution in one platform—",
  );
  await expect(descriptionLines.nth(1)).toHaveText(
    "from decisions and approval through action and verification.",
  );
  await expect(descriptionLines.nth(0)).toHaveCSS("display", "block");
  expect((await descriptionLines.nth(1).boundingBox())!.y).toBeGreaterThan(
    (await descriptionLines.nth(0).boundingBox())!.y,
  );

  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/solution-dataq`);
    const fit = page.locator("#qdata-fit-title").locator("xpath=ancestor::section[1]");
    const titles = fit.locator("article h3");
    await expect(titles).toHaveCount(4);
    for (const title of await titles.all()) {
      await expect(title).toHaveCSS("text-align", "left");
    }
  }
});

test("mobile CubeON architecture reveals each card upward on arrival", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ko/solution-cubeon", { waitUntil: "domcontentloaded" });

  const section = page.locator("#cubeon-architecture");
  const cards = section.locator("[data-solution-progress-item]");
  await expect(cards).toHaveCount(8);

  await expect(cards.first()).not.toHaveAttribute("data-revealed", "true");
  await expect(cards.first()).toHaveCSS("opacity", "0");
  const initialTransform = await cards
    .first()
    .evaluate((element) => getComputedStyle(element).transform);
  expect(initialTransform).not.toBe("none");

  await cards.first().scrollIntoViewIfNeeded();
  await expect(cards.first()).toHaveAttribute("data-revealed", "true");
  await expect(cards.first()).toHaveCSS("opacity", "1");
  await expect(cards.first()).toHaveCSS("transform", "none");
  await expect(cards.last()).not.toHaveAttribute("data-revealed", "true");

  await cards.last().scrollIntoViewIfNeeded();
  await expect(cards.last()).toHaveAttribute("data-revealed", "true");
  await expect(cards.last()).toHaveCSS("opacity", "1");
  await expect(cards.last()).toHaveCSS("transform", "none");
});
test("mobile CubeON overview cards keep horizontal page margins", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/ko/solution-cubeon", { waitUntil: "domcontentloaded" });

  const section = page.locator("#cubeon-overview-title").locator("xpath=ancestor::section[1]");
  const cards = section.locator("article");
  await expect(cards).toHaveCount(4);

  const bounds = await cards.evaluateAll((items) =>
    items.map((item) => {
      const rect = item.getBoundingClientRect();
      return { left: rect.left, right: window.innerWidth - rect.right, width: rect.width };
    }),
  );

  expect(bounds.every(({ left, right }) => left >= 15 && right >= 15)).toBe(true);
  expect(bounds.every(({ width }) => width <= 358)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
test("CubeON overview keeps the same tablet margins after client navigation and reload", async ({
  page,
}) => {
  test.setTimeout(90_000);

  await page.setViewportSize({ width: 1024, height: 900 });
  await preparePage(page, "/ko/solution-agentq");

  await page
    .locator('footer a[href="/ko/solution-cubeon"]')
    .evaluate((link) => (link as HTMLAnchorElement).click());
  await expect(page).toHaveURL(/\/ko\/solution-cubeon$/);
  await expect(page.locator("#cubeon-overview-title")).toBeAttached();
  await page.evaluate(() => document.fonts.ready);

  const getOverviewBounds = async () => {
    const section = page.locator("#cubeon-overview-title").locator("xpath=ancestor::section[1]");
    const grid = section.locator("article").first().locator("xpath=..");
    return grid.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return {
        left: rect.left,
        right: document.documentElement.clientWidth - rect.right,
        width: rect.width,
      };
    });
  };

  const navigationBounds = await getOverviewBounds();
  expect(navigationBounds.left).toBeGreaterThanOrEqual(19.5);
  expect(navigationBounds.right).toBeGreaterThanOrEqual(19.5);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("#cubeon-overview-title")).toBeAttached();
  const reloadBounds = await getOverviewBounds();

  expect(Math.abs(navigationBounds.left - reloadBounds.left)).toBeLessThanOrEqual(1);
  expect(Math.abs(navigationBounds.right - reloadBounds.right)).toBeLessThanOrEqual(1);
  expect(Math.abs(navigationBounds.width - reloadBounds.width)).toBeLessThanOrEqual(1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(1);
});
test("English QData centers every section heading and preserves 40px fit card bottoms", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-dataq");

  for (const headingId of [
    "#qdata-intro-title",
    "#qdata-overview-title",
    "#qdata-pipeline-title",
    "#qdata-features-title",
    "#qdata-standards-title",
    "#qdata-fit-title",
  ]) {
    const title = page.locator(headingId);
    const heading = title.locator("xpath=..");
    const description = heading.locator("div").last();
    await expect(description).toHaveCSS("text-align", "center");
    await expect(description.locator("span").first()).toHaveCSS("white-space", "normal");
    const metrics = await heading.evaluate((element) => {
      const viewportCenter = window.innerWidth / 2;
      const getTextLineCenters = (target: Element) => {
        const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
        const centers: number[] = [];
        let node = walker.nextNode();
        while (node) {
          if (node.textContent?.trim()) {
            const range = document.createRange();
            range.selectNodeContents(node);
            centers.push(
              ...Array.from(range.getClientRects())
                .filter((rect) => rect.width > 0)
                .map((rect) => rect.left + rect.width / 2),
            );
          }
          node = walker.nextNode();
        }
        return centers;
      };
      const titleElement = element.querySelector("h2");
      const descriptionElement = element.querySelector(":scope > div");
      return {
        viewportCenter,
        titleLineCenters: titleElement ? getTextLineCenters(titleElement) : [],
        descriptionLineCenters: descriptionElement ? getTextLineCenters(descriptionElement) : [],
        descriptionClientWidth: descriptionElement?.clientWidth ?? 0,
        descriptionScrollWidth: descriptionElement?.scrollWidth ?? 0,
      };
    });
    expect(metrics.descriptionScrollWidth).toBeLessThanOrEqual(metrics.descriptionClientWidth + 1);
    for (const center of [...metrics.titleLineCenters, ...metrics.descriptionLineCenters]) {
      expect(Math.abs(center - metrics.viewportCenter)).toBeLessThanOrEqual(1);
    }
  }

  const fitSection = page.locator("#qdata-fit-title").locator("xpath=ancestor::section[1]");
  const fitCards = fitSection.locator("article");
  const descriptionTops: number[] = [];
  await expect(fitCards.first()).toBeVisible();
  for (const card of await fitCards.all()) {
    await expect(card).toHaveCSS("padding-bottom", "40px");
    await expect(card.locator("h3")).toHaveCSS("text-align", "left");
    const [cardBox, iconBox, titleBox, firstLineBox, lastLineBox] = await Promise.all([
      card.boundingBox(),
      card.locator(":scope > span").boundingBox(),
      card.locator("h3").boundingBox(),
      card.locator("div > span").first().boundingBox(),
      card.locator("div > span").last().boundingBox(),
    ]);
    expect(cardBox).not.toBeNull();
    expect(iconBox).not.toBeNull();
    expect(titleBox).not.toBeNull();
    expect(firstLineBox).not.toBeNull();
    expect(lastLineBox).not.toBeNull();
    expect(titleBox!.x).toBeGreaterThan(iconBox!.x + iconBox!.width);
    expect(Math.abs(titleBox!.x - firstLineBox!.x)).toBeLessThanOrEqual(1);
    expect(firstLineBox!.y - (titleBox!.y + titleBox!.height)).toBeGreaterThanOrEqual(15);
    expect(
      cardBox!.y + cardBox!.height - (lastLineBox!.y + lastLineBox!.height),
    ).toBeGreaterThanOrEqual(39);
    descriptionTops.push(firstLineBox!.y);
  }
  expect(Math.abs(descriptionTops[0] - descriptionTops[1])).toBeLessThanOrEqual(1);
  expect(Math.abs(descriptionTops[2] - descriptionTops[3])).toBeLessThanOrEqual(1);
  await expectSectionContains(fitSection, fitCards.last());
  await fitSection.screenshot({ path: "tmp/visual-qa/en-solution-qdata-fit.png" });
});
test("Korean QData overview uses the Figma card icons", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await preparePage(page, "/ko/solution-dataq");

  const overview = page.locator("#qdata-overview-title").locator("xpath=ancestor::section[1]");
  const icons = overview.locator("article img");
  await expect(icons).toHaveCount(4);
  await overview.scrollIntoViewIfNeeded();

  const metrics = await overview.evaluate((section) => {
    const sectionRect = section.getBoundingClientRect();
    const grid = section.querySelector("article")?.parentElement;
    return {
      height: sectionRect.height,
      background: getComputedStyle(section).backgroundColor,
      gridTop: grid ? grid.getBoundingClientRect().top - sectionRect.top : 0,
      cards: Array.from(section.querySelectorAll("article")).map((card) => {
        const cardRect = card.getBoundingClientRect();
        const image = card.querySelector("img") as HTMLImageElement;
        const imageRect = image.getBoundingClientRect();
        return {
          width: cardRect.width,
          height: cardRect.height,
          padding: getComputedStyle(card).padding,
          imageWidth: imageRect.width,
          imageHeight: imageRect.height,
          src: image.getAttribute("src"),
          naturalWidth: image.naturalWidth,
        };
      }),
    };
  });

  expect(metrics.height).toBeGreaterThanOrEqual(977);
  expect(metrics.height).toBeLessThanOrEqual(978);
  expect(metrics.background).toBe("rgb(245, 246, 249)");
  expect(metrics.gridTop).toBeGreaterThanOrEqual(465);
  expect(metrics.gridTop).toBeLessThanOrEqual(466);
  expect(metrics.cards.map(({ width, height, padding }) => ({ width, height, padding }))).toEqual(
    Array.from({ length: 4 }, () => ({ width: 625, height: 169, padding: "40px" })),
  );
  expect(metrics.cards.map(({ imageWidth, imageHeight }) => [imageWidth, imageHeight])).toEqual([
    [56, 56],
    [56, 56],
    [56, 56],
    [60, 60],
  ]);
  expect(metrics.cards.map(({ src }) => src)).toEqual([
    "/assets/solution-qdata/overview-connect.png",
    "/assets/solution-qdata/overview-standardize.png",
    "/assets/solution-qdata/overview-ready.png",
    "/assets/solution-qdata/overview-service.png",
  ]);
  expect(metrics.cards.every(({ naturalWidth }) => naturalWidth === 192)).toBe(true);

  const fitSection = page.locator("#qdata-fit-title").locator("xpath=ancestor::section[1]");
  const fitIcons = fitSection.locator("article img");
  await expect(fitIcons).toHaveCount(4);
  await fitSection.scrollIntoViewIfNeeded();
  await expect(fitIcons.first()).toBeVisible();
  await expect
    .poll(() =>
      fitIcons.evaluateAll((images) =>
        images.every(
          (image) =>
            (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);
  const fitIconMetrics = await fitIcons.evaluateAll((images) =>
    images.map((image) => ({
      src: image.getAttribute("src"),
      width: image.getBoundingClientRect().width,
      height: image.getBoundingClientRect().height,
      naturalWidth: (image as HTMLImageElement).naturalWidth,
    })),
  );
  expect(fitIconMetrics.map(({ src }) => src)).toEqual([
    "/assets/solution-qdata/fit-data-readiness.png",
    "/assets/solution-qdata/fit-network-link.png",
    "/assets/solution-qdata/fit-secure-network.png",
    "/assets/solution-qdata/fit-document-search.png",
  ]);
  expect(fitIconMetrics.every(({ width, height }) => width === 56 && height === 56)).toBe(true);
  expect(fitIconMetrics.every(({ naturalWidth }) => naturalWidth === 192)).toBe(true);
  const fitMetrics = await fitSection.evaluate((section) => {
    const sectionRect = section.getBoundingClientRect();
    const grid = section.querySelector("article")?.parentElement;
    return {
      height: sectionRect.height,
      background: getComputedStyle(section).backgroundColor,
      gridTop: grid ? grid.getBoundingClientRect().top - sectionRect.top : 0,
      cards: Array.from(section.querySelectorAll("article")).map((card) => {
        const cardRect = card.getBoundingClientRect();
        return {
          width: cardRect.width,
          height: cardRect.height,
          padding: getComputedStyle(card).padding,
        };
      }),
    };
  });
  expect(fitMetrics.height).toBeGreaterThanOrEqual(937);
  expect(fitMetrics.height).toBeLessThanOrEqual(938);
  expect(fitMetrics.background).toBe("rgb(41, 98, 231)");
  expect(fitMetrics.gridTop).toBeGreaterThanOrEqual(425);
  expect(fitMetrics.gridTop).toBeLessThanOrEqual(426);
  expect(fitMetrics.cards).toEqual(
    Array.from({ length: 4 }, () => ({ width: 625, height: 169, padding: "40px" })),
  );
  await fitSection.screenshot({ path: "tmp/visual-qa/ko-solution-qdata-fit-icons.png" });

  await overview.screenshot({ path: "tmp/visual-qa/ko-solution-qdata-overview-icons.png" });

  for (const width of [1024, 768, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  }
});
test("Korean QFactory overview uses the Figma card icons", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await preparePage(page, "/ko/solution-factoryq");

  const overview = page.locator("#factoryq-overview-title").locator("xpath=ancestor::section[1]");
  const icons = overview.locator("article img");
  await expect(icons).toHaveCount(4);
  await overview.scrollIntoViewIfNeeded();

  const metrics = await overview.evaluate((section) => {
    const sectionRect = section.getBoundingClientRect();
    const grid = section.querySelector("article")?.parentElement;
    return {
      height: sectionRect.height,
      background: getComputedStyle(section).backgroundColor,
      gridTop: grid ? grid.getBoundingClientRect().top - sectionRect.top : 0,
      cards: Array.from(section.querySelectorAll("article")).map((card) => {
        const cardRect = card.getBoundingClientRect();
        const image = card.querySelector("img") as HTMLImageElement;
        const imageRect = image.getBoundingClientRect();
        return {
          width: cardRect.width,
          height: cardRect.height,
          padding: getComputedStyle(card).padding,
          imageWidth: imageRect.width,
          imageHeight: imageRect.height,
          src: image.getAttribute("src"),
          naturalWidth: image.naturalWidth,
        };
      }),
    };
  });

  expect(metrics.height).toBeGreaterThanOrEqual(917);
  expect(metrics.height).toBeLessThanOrEqual(918);
  expect(metrics.background).toBe("rgb(245, 246, 249)");
  expect(metrics.gridTop).toBeGreaterThanOrEqual(405);
  expect(metrics.gridTop).toBeLessThanOrEqual(406);
  expect(metrics.cards.map(({ width, height, padding }) => ({ width, height, padding }))).toEqual(
    Array.from({ length: 4 }, () => ({ width: 625, height: 169, padding: "40px" })),
  );
  expect(
    metrics.cards.every(({ imageWidth, imageHeight }) => imageWidth === 56 && imageHeight === 56),
  ).toBe(true);
  expect(metrics.cards.map(({ src }) => src)).toEqual([
    "/assets/solution-factoryq/overview-data-integration.png",
    "/assets/solution-factoryq/overview-anomaly-detection.png",
    "/assets/solution-factoryq/overview-predictive-quality.png",
    "/assets/solution-factoryq/overview-production-energy.png",
  ]);
  expect(metrics.cards.every(({ naturalWidth }) => naturalWidth === 224)).toBe(true);

  const fitSection = page.locator("#factoryq-fit-title").locator("xpath=ancestor::section[1]");
  const fitIcons = fitSection.locator("article img");
  await expect(fitIcons).toHaveCount(4);
  await fitSection.scrollIntoViewIfNeeded();
  await expect(fitIcons.first()).toBeVisible();
  await expect
    .poll(() =>
      fitIcons.evaluateAll((images) =>
        images.every(
          (image) =>
            (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);

  const fitMetrics = await fitSection.evaluate((section) => {
    const sectionRect = section.getBoundingClientRect();
    const grid = section.querySelector("article")?.parentElement;
    return {
      height: sectionRect.height,
      background: getComputedStyle(section).backgroundColor,
      gridTop: grid ? grid.getBoundingClientRect().top - sectionRect.top : 0,
      rowGap: grid ? getComputedStyle(grid).rowGap : "",
      columnGap: grid ? getComputedStyle(grid).columnGap : "",
      cards: Array.from(section.querySelectorAll("article")).map((card) => {
        const cardRect = card.getBoundingClientRect();
        const image = card.querySelector("img") as HTMLImageElement;
        const imageRect = image.getBoundingClientRect();
        return {
          width: cardRect.width,
          height: cardRect.height,
          padding: getComputedStyle(card).padding,
          imageWidth: imageRect.width,
          imageHeight: imageRect.height,
          src: image.getAttribute("src"),
          naturalWidth: image.naturalWidth,
        };
      }),
    };
  });

  expect(fitMetrics.height).toBeGreaterThanOrEqual(937);
  expect(fitMetrics.height).toBeLessThanOrEqual(938);
  expect(fitMetrics.background).toBe("rgb(41, 98, 231)");
  expect(fitMetrics.gridTop).toBeGreaterThanOrEqual(425);
  expect(fitMetrics.gridTop).toBeLessThanOrEqual(426);
  expect(fitMetrics.rowGap).toBe("24px");
  expect(fitMetrics.columnGap).toBe("30px");
  expect(
    fitMetrics.cards.map(({ width, height, padding }) => ({ width, height, padding })),
  ).toEqual(Array.from({ length: 4 }, () => ({ width: 625, height: 169, padding: "40px" })));
  expect(
    fitMetrics.cards.every(
      ({ imageWidth, imageHeight }) => imageWidth === 56 && imageHeight === 56,
    ),
  ).toBe(true);
  expect(fitMetrics.cards.map(({ src }) => src)).toEqual([
    "/assets/solution-factoryq/fit-threshold-line.png",
    "/assets/solution-factoryq/fit-expert-process.png",
    "/assets/solution-factoryq/fit-continuous-line.png",
    "/assets/solution-factoryq/fit-energy-intensive.png",
  ]);
  expect(fitMetrics.cards.every(({ naturalWidth }) => naturalWidth === 224)).toBe(true);

  await fitSection.screenshot({ path: "tmp/visual-qa/ko-solution-factoryq-fit-icons.png" });
  await overview.screenshot({ path: "tmp/visual-qa/ko-solution-factoryq-overview-icons.png" });

  for (const locale of ["ko", "en"]) {
    await preparePage(page, "/" + locale + "/solution-factoryq");
    for (const width of [1024, 768, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  }
});
test("QFactory uses compact tablet cards and stacks overview and application details at 768px", async ({
  page,
}) => {
  test.setTimeout(90_000);

  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/solution-factoryq`);

    const overviewCards = page
      .locator("#factoryq-overview-title")
      .locator("xpath=ancestor::section[1]")
      .locator("article");
    const applicationDetails = page
      .locator("#factoryq-applications-title")
      .locator("xpath=ancestor::section[1]")
      .locator("article")
      .first()
      .locator("dl > div");
    const featureCards = page.locator("#factoryq-architecture [data-solution-progress-item]");

    await page.setViewportSize({ width: 1024, height: 900 });
    await page.waitForTimeout(200);

    const overviewTablet = await overviewCards.evaluateAll((cards) =>
      cards.map((card) => card.getBoundingClientRect().toJSON()),
    );
    expect(Math.abs(overviewTablet[0].y - overviewTablet[1].y)).toBeLessThanOrEqual(2);
    expect(Math.abs(overviewTablet[2].y - overviewTablet[3].y)).toBeLessThanOrEqual(2);
    expect(overviewTablet[0].x).toBeLessThan(overviewTablet[1].x);
    expect(overviewTablet[0].y).toBeLessThan(overviewTablet[2].y);

    const detailTablet = await applicationDetails.evaluateAll((details) =>
      details.map((detail) => detail.getBoundingClientRect().toJSON()),
    );
    expect(Math.abs(detailTablet[0].y - detailTablet[1].y)).toBeLessThanOrEqual(2);
    expect(detailTablet[0].x).toBeLessThan(detailTablet[1].x);

    await expect(featureCards.first()).toHaveCSS("width", "455px");

    await page.setViewportSize({ width: 768, height: 900 });
    await page.waitForTimeout(200);

    const overviewMobile = await overviewCards.evaluateAll((cards) =>
      cards.map((card) => card.getBoundingClientRect().toJSON()),
    );
    for (let index = 1; index < overviewMobile.length; index += 1) {
      expect(overviewMobile[index - 1].y).toBeLessThan(overviewMobile[index].y);
    }

    const detailMobile = await applicationDetails.evaluateAll((details) =>
      details.map((detail) => detail.getBoundingClientRect().toJSON()),
    );
    expect(detailMobile[0].y).toBeLessThan(detailMobile[1].y);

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
test("English QFactory aligns Manufacturing AX copy beside its number and separates details", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-factoryq");

  const applicationsSection = page
    .locator("#factoryq-applications-title")
    .locator("xpath=ancestor::section[1]");
  const applicationCards = applicationsSection.locator("article");
  await expect(applicationCards).toHaveCount(6);
  await expect(applicationCards.first()).toBeVisible();

  for (const card of await applicationCards.all()) {
    const [numberBox, titleBox, descriptionBox, detailsBox] = await Promise.all([
      card.locator("header span").boundingBox(),
      card.locator("h3").boundingBox(),
      card.locator("header + p").boundingBox(),
      card.locator("dl").boundingBox(),
    ]);
    expect(numberBox).not.toBeNull();
    expect(titleBox).not.toBeNull();
    expect(descriptionBox).not.toBeNull();
    expect(detailsBox).not.toBeNull();
    expect(titleBox!.x).toBeGreaterThan(numberBox!.x + numberBox!.width);
    expect(Math.abs(titleBox!.x - descriptionBox!.x)).toBeLessThanOrEqual(1);
    expect(detailsBox!.y - (descriptionBox!.y + descriptionBox!.height)).toBeGreaterThanOrEqual(
      23.5,
    );
    await expect(card.locator("h3")).toHaveCSS("text-align", "left");
    for (const detailTitle of await card.locator("dt").all()) {
      await expect(detailTitle).toHaveCSS("text-align", "left");
    }
  }

  await applicationsSection.screenshot({
    path: "tmp/visual-qa/en-solution-factoryq-manufacturing-ax.png",
  });
});
test("English QFactory aligns Ideal Use Cases copy beside its icon without forced lower-card breaks", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-factoryq");

  const fitSection = page.locator("#factoryq-fit-title").locator("xpath=ancestor::section[1]");
  const cards = fitSection.locator("article");
  await expect(cards).toHaveCount(4);
  await expect(cards.first()).toBeVisible();

  for (const card of await cards.all()) {
    const [iconBox, titleBox, descriptionBox] = await Promise.all([
      card.locator(":scope > span").boundingBox(),
      card.locator("h3").boundingBox(),
      card.locator("div > span").first().boundingBox(),
    ]);
    expect(iconBox).not.toBeNull();
    expect(titleBox).not.toBeNull();
    expect(descriptionBox).not.toBeNull();
    expect(titleBox!.x).toBeGreaterThan(iconBox!.x + iconBox!.width);
    expect(Math.abs(titleBox!.x - descriptionBox!.x)).toBeLessThanOrEqual(1);
    await expect(card.locator("h3")).toHaveCSS("text-align", "left");
  }

  await expect(cards.nth(2).locator("div > span")).toHaveCount(1);
  await expect(cards.nth(3).locator("div > span")).toHaveCount(1);
  await fitSection.screenshot({ path: "tmp/visual-qa/en-solution-factoryq-fit.png" });
});
test("English QFactory contains architecture copy and preserves 30px application card bottoms", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-factoryq");

  const architectureTitle = page.locator("#factoryq-architecture-title");
  const architectureHeading = architectureTitle.locator("xpath=..");
  const architectureDescription = architectureHeading.locator("div").last();
  await expect(architectureDescription.locator("span").first()).toHaveCSS("white-space", "normal");
  const architectureMetrics = await architectureDescription.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
  }));
  expect(architectureMetrics.scrollWidth).toBeLessThanOrEqual(architectureMetrics.clientWidth + 1);
  const architectureTitleLineWidths = await architectureTitle.evaluate((element) => {
    const widthsByLine = new Map<number, number>();
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      if (node.textContent?.trim()) {
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) {
          const lineTop = Math.round(rect.top);
          widthsByLine.set(lineTop, (widthsByLine.get(lineTop) ?? 0) + rect.width);
        }
      }
      node = walker.nextNode();
    }
    return Array.from(widthsByLine.values());
  });
  expect(
    Math.min(...architectureTitleLineWidths) / Math.max(...architectureTitleLineWidths),
  ).toBeGreaterThanOrEqual(0.7);

  const applicationsSection = page
    .locator("#factoryq-applications-title")
    .locator("xpath=ancestor::section[1]");
  const applicationCards = applicationsSection.locator("article");
  await expect(applicationCards.first()).toBeVisible();
  for (const card of await applicationCards.all()) {
    await expect(card).toHaveCSS("padding-bottom", "30px");
    const [cardBox, lastLineBox] = await Promise.all([
      card.boundingBox(),
      card.locator("dd").last().boundingBox(),
    ]);
    expect(cardBox).not.toBeNull();
    expect(lastLineBox).not.toBeNull();
    expect(
      cardBox!.y + cardBox!.height - (lastLineBox!.y + lastLineBox!.height),
    ).toBeGreaterThanOrEqual(27.5);

    const detailBoxes = card.locator("dl > div");
    for (const detailBox of await detailBoxes.all()) {
      await expect(detailBox).toHaveCSS("padding-bottom", "30px");
      await expect(detailBox.locator("dt")).toHaveCSS("text-align", "left");
      const [detailBoxBounds, detailTextBounds] = await Promise.all([
        detailBox.boundingBox(),
        detailBox.locator("dd").boundingBox(),
      ]);
      expect(detailBoxBounds).not.toBeNull();
      expect(detailTextBounds).not.toBeNull();
      expect(
        detailBoxBounds!.y +
          detailBoxBounds!.height -
          (detailTextBounds!.y + detailTextBounds!.height),
      ).toBeGreaterThanOrEqual(27.5);
    }
  }
  const detailBaselines = await applicationCards.evaluateAll((cards) =>
    cards.map((card) => {
      const cardRect = card.getBoundingClientRect();
      const detailBoxes = card.querySelectorAll("dl > div");
      const lastDetailRect = detailBoxes[detailBoxes.length - 1]?.getBoundingClientRect();
      return {
        rowTop: Math.round(cardRect.top),
        bottom: lastDetailRect?.bottom ?? 0,
      };
    }),
  );
  for (const rowTop of new Set(detailBaselines.map((item) => item.rowTop))) {
    const bottoms = detailBaselines
      .filter((item) => item.rowTop === rowTop)
      .map((item) => item.bottom);
    expect(Math.max(...bottoms) - Math.min(...bottoms)).toBeLessThanOrEqual(1);
  }
  await expectSectionContains(applicationsSection, applicationCards.last());
  await applicationsSection.screenshot({
    path: "tmp/visual-qa/en-solution-factoryq-applications.png",
  });
  await page
    .locator("#factoryq-architecture")
    .screenshot({ path: "tmp/visual-qa/en-solution-factoryq-architecture.png" });
});
test("English AgentQ Runtime Pipeline card descriptions wrap naturally", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-agentq");

  const section = page.locator("#agentq-pipeline-title").locator("xpath=ancestor::section[1]");
  const cards = section.locator("article").filter({ has: page.locator(":scope > span") });
  await expect(cards).toHaveCount(6);
  await expect(cards.first()).toBeVisible();

  for (const card of await cards.all()) {
    await expect(card.locator("p > span")).toHaveCount(1);
    const overflow = await card
      .locator("p")
      .evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  }

  const allCards = section.locator("article");
  for (const index of [6, 7]) {
    const noteCard = allCards.nth(index);
    await expect(noteCard).toHaveCSS("padding-top", "40px");
    await expect(noteCard).toHaveCSS("padding-bottom", "40px");
    const [cardBox, bodyBox] = await Promise.all([
      noteCard.boundingBox(),
      noteCard.locator("p").boundingBox(),
    ]);
    expect(cardBox).not.toBeNull();
    expect(bodyBox).not.toBeNull();
    expect(cardBox!.y + cardBox!.height - (bodyBox!.y + bodyBox!.height)).toBeGreaterThanOrEqual(
      39.5,
    );
  }
});
test("English AgentQ Features copy wraps inside the sticky lead without entering the cards", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-agentq");

  const section = page.locator("#agentq-architecture");
  const heading = page.locator("#agentq-architecture-title").locator("xpath=..");
  const description = heading.locator("div").last();
  const firstCard = section.locator("article").first();
  await expect(description).toBeVisible();
  await expect(description.locator("span").first()).toHaveCSS("white-space", "normal");

  const [descriptionBox, firstCardBox, overflow] = await Promise.all([
    description.boundingBox(),
    firstCard.boundingBox(),
    description.evaluate((element) => element.scrollWidth - element.clientWidth),
  ]);
  expect(descriptionBox).not.toBeNull();
  expect(firstCardBox).not.toBeNull();
  expect(overflow).toBeLessThanOrEqual(1);
  expect(descriptionBox!.x + descriptionBox!.width).toBeLessThan(firstCardBox!.x);

  await section.screenshot({ path: "tmp/visual-qa/en-solution-agentq-features.png" });
});
test("English AgentQ overview centers its heading copy and lets selected cards wrap naturally", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-agentq");

  const overview = page.locator("#agentq-overview-title").locator("xpath=ancestor::section[1]");
  const description = overview.locator("header > div");
  const lines = description.locator("span");
  await expect(lines).toHaveCount(2);
  await expect(description).toHaveCSS("text-align", "center");

  const lineCenters = await lines.evaluateAll((items) =>
    items.map((item) => {
      const range = document.createRange();
      range.selectNodeContents(item);
      const rect = range.getBoundingClientRect();
      return rect.left + rect.width / 2;
    }),
  );
  for (const center of lineCenters) {
    expect(Math.abs(center - 720)).toBeLessThanOrEqual(1);
  }

  const cards = overview.locator("article");
  await expect(cards).toHaveCount(4);
  await expect(cards.nth(0).locator("div > span")).toHaveCount(1);
  await expect(cards.nth(1).locator("div > span")).toHaveCount(2);
  await expect(cards.nth(2).locator("div > span")).toHaveCount(2);
  await expect(cards.nth(3).locator("div > span")).toHaveCount(1);

  await overview.screenshot({ path: "tmp/visual-qa/en-solution-agentq-overview.png" });
});
test("Korean AgentQ overview uses the Figma card icons", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await preparePage(page, "/ko/solution-agentq");

  const overview = page.locator("#agentq-overview-title").locator("xpath=ancestor::section[1]");
  const icons = overview.locator("article img");
  await expect(icons).toHaveCount(4);
  await overview.scrollIntoViewIfNeeded();
  await expect(icons.first()).toBeVisible();
  await expect
    .poll(() =>
      icons.evaluateAll((images) =>
        images.every(
          (image) =>
            (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);

  const metrics = await overview.evaluate((section) => {
    const sectionRect = section.getBoundingClientRect();
    const grid = section.querySelector("article")?.parentElement;
    return {
      height: sectionRect.height,
      background: getComputedStyle(section).backgroundColor,
      gridTop: grid ? grid.getBoundingClientRect().top - sectionRect.top : 0,
      rowGap: grid ? getComputedStyle(grid).rowGap : "",
      columnGap: grid ? getComputedStyle(grid).columnGap : "",
      cards: Array.from(section.querySelectorAll("article")).map((card) => {
        const cardRect = card.getBoundingClientRect();
        const image = card.querySelector("img") as HTMLImageElement;
        const imageRect = image.getBoundingClientRect();
        return {
          width: cardRect.width,
          height: cardRect.height,
          padding: getComputedStyle(card).padding,
          background: getComputedStyle(card).backgroundColor,
          imageWidth: imageRect.width,
          imageHeight: imageRect.height,
          src: image.getAttribute("src"),
          naturalWidth: image.naturalWidth,
        };
      }),
    };
  });

  expect(metrics.height).toBeGreaterThanOrEqual(917);
  expect(metrics.height).toBeLessThanOrEqual(918);
  expect(metrics.background).toBe("rgb(255, 255, 255)");
  expect(metrics.gridTop).toBeGreaterThanOrEqual(405);
  expect(metrics.gridTop).toBeLessThanOrEqual(406);
  expect(metrics.rowGap).toBe("24px");
  expect(metrics.columnGap).toBe("30px");
  expect(
    metrics.cards.map(({ width, height, padding, background }) => ({
      width,
      height,
      padding,
      background,
    })),
  ).toEqual(
    Array.from({ length: 4 }, () => ({
      width: 625,
      height: 169,
      padding: "40px",
      background: "rgb(245, 246, 249)",
    })),
  );
  expect(
    metrics.cards.every(({ imageWidth, imageHeight }) => imageWidth === 56 && imageHeight === 56),
  ).toBe(true);
  expect(metrics.cards.map(({ src }) => src)).toEqual([
    "/assets/solution-agentq/overview-agent-hub.png",
    "/assets/solution-agentq/overview-orchestration.png",
    "/assets/solution-agentq/overview-evidence-security.png",
    "/assets/solution-agentq/overview-reviewable-output.png",
  ]);
  expect(metrics.cards.every(({ naturalWidth }) => naturalWidth === 224)).toBe(true);

  await overview.screenshot({ path: "tmp/visual-qa/ko-solution-agentq-overview-icons.png" });

  const fitSection = page.locator("#agentq-fit-title").locator("xpath=ancestor::section[1]");
  const fitCards = fitSection.locator("article");
  const fitIcons = fitCards.locator("img");
  await expect(fitCards).toHaveCount(6);
  await expect(fitIcons).toHaveCount(6);
  await fitSection.scrollIntoViewIfNeeded();
  await expect(fitIcons.first()).toBeVisible();
  await expect
    .poll(() =>
      fitIcons.evaluateAll((images) =>
        images.every(
          (image) =>
            (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);

  const fitMetrics = await fitSection.evaluate((section) => {
    const sectionRect = section.getBoundingClientRect();
    const grid = section.querySelector("article")?.parentElement;
    const gridRect = grid?.getBoundingClientRect();
    return {
      height: sectionRect.height,
      background: getComputedStyle(section).backgroundColor,
      gridTop: gridRect ? gridRect.top - sectionRect.top : 0,
      gridWidth: gridRect?.width ?? 0,
      gridHeight: gridRect?.height ?? 0,
      rowGap: grid ? getComputedStyle(grid).rowGap : "",
      columnGap: grid ? getComputedStyle(grid).columnGap : "",
      cards: Array.from(section.querySelectorAll("article")).map((card) => {
        const cardRect = card.getBoundingClientRect();
        const image = card.querySelector("img") as HTMLImageElement;
        const imageRect = image.getBoundingClientRect();
        return {
          width: cardRect.width,
          height: cardRect.height,
          padding: getComputedStyle(card).padding,
          radius: getComputedStyle(card).borderRadius,
          imageWidth: imageRect.width,
          imageHeight: imageRect.height,
          src: image.getAttribute("src"),
        };
      }),
    };
  });

  expect(fitMetrics.height).toBeGreaterThanOrEqual(1121);
  expect(fitMetrics.height).toBeLessThanOrEqual(1122);
  expect(fitMetrics.background).toBe("rgb(41, 98, 231)");
  expect(fitMetrics.gridTop).toBeGreaterThanOrEqual(383);
  expect(fitMetrics.gridTop).toBeLessThanOrEqual(384);
  expect(fitMetrics.gridWidth).toBe(1280);
  expect(fitMetrics.gridHeight).toBe(630);
  expect(fitMetrics.rowGap).toBe("18px");
  expect(fitMetrics.columnGap).toBe("18px");
  for (const card of fitMetrics.cards) {
    expect(card.width).toBeGreaterThanOrEqual(414.65);
    expect(card.width).toBeLessThanOrEqual(414.68);
    expect(card.height).toBe(306);
    expect(card.padding).toBe("40px");
    expect(card.radius).toBe("8px");
    expect(card.imageWidth).toBe(32);
    expect(card.imageHeight).toBe(32);
  }
  expect(fitMetrics.cards.map(({ src }) => src)).toEqual([
    "/assets/solution-agentq/fit-documents.svg",
    "/assets/solution-agentq/fit-rules.svg",
    "/assets/solution-agentq/fit-data.svg",
    "/assets/solution-agentq/fit-workflow.svg",
    "/assets/solution-agentq/fit-report.svg",
    "/assets/solution-agentq/fit-secure.svg",
  ]);

  await fitSection.screenshot({ path: "tmp/visual-qa/ko-solution-agentq-fit.png" });

  for (const locale of ["ko", "en"]) {
    await preparePage(page, "/" + locale + "/solution-agentq");
    for (const width of [1024, 768, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  }
});
test("English AgentQ preserves requested card bottoms across all three card groups", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-agentq");

  const groups = [
    { headingId: "#agentq-pipeline-title", count: 6, padding: 36, tolerance: 33.5 },
    { headingId: "#agentq-workflows-title", count: 2, padding: 40, tolerance: 37.5 },
    { headingId: "#agentq-fit-title", count: 6, padding: 40, tolerance: 37.5 },
  ] as const;

  for (const group of groups) {
    const section = page.locator(group.headingId).locator("xpath=ancestor::section[1]");
    const cards = section.locator("article");
    await expect(cards.first()).toBeVisible();
    for (let index = 0; index < group.count; index += 1) {
      const card = cards.nth(index);
      await expect(card).toHaveCSS("padding-bottom", `${group.padding}px`);
      const [cardBox, bodyBox] = await Promise.all([
        card.boundingBox(),
        card.locator(":scope > p").boundingBox(),
      ]);
      expect(cardBox).not.toBeNull();
      expect(bodyBox).not.toBeNull();
      expect(cardBox!.y + cardBox!.height - (bodyBox!.y + bodyBox!.height)).toBeGreaterThanOrEqual(
        group.tolerance,
      );
    }
    await expectSectionContains(section, cards.nth(group.count - 1));
  }

  await page
    .locator("#agentq-pipeline-title")
    .locator("xpath=ancestor::section[1]")
    .screenshot({ path: "tmp/visual-qa/en-solution-agentq-pipeline.png" });
  await page
    .locator("#agentq-workflows-title")
    .locator("xpath=ancestor::section[1]")
    .screenshot({ path: "tmp/visual-qa/en-solution-agentq-workflows.png" });
  await page
    .locator("#agentq-fit-title")
    .locator("xpath=ancestor::section[1]")
    .screenshot({ path: "tmp/visual-qa/en-solution-agentq-fit.png" });
});

test("AgentQ tablet sections use the requested two-column grids", async ({ page }) => {
  test.setTimeout(90_000);

  const groups = [
    { headingId: "#agentq-pipeline-title", count: 6 },
    { headingId: "#agentq-workflows-title", count: 2 },
    { headingId: "#agentq-fit-title", count: 6 },
  ] as const;

  for (const locale of ["ko", "en"] as const) {
    await page.setViewportSize({ width: 1024, height: 900 });
    await preparePage(page, `/${locale}/solution-agentq`);

    const featuresHeading = page.locator("#agentq-architecture-title").locator("xpath=..");
    await expect(featuresHeading).toHaveCSS("text-align", "center");

    const featureDescriptionLines = page.locator(
      "#agentq-architecture [data-solution-progress-item] > div:first-child > p > span",
    );
    const fitDescriptionLines = page
      .locator("#agentq-fit-title")
      .locator("xpath=ancestor::section[1]")
      .locator("article > p > span");

    for (const lines of [featureDescriptionLines, fitDescriptionLines]) {
      expect(await lines.count()).toBeGreaterThan(0);
      expect(
        (
          await lines.evaluateAll((items) => items.map((item) => getComputedStyle(item).display))
        ).every((display) => display === "inline"),
      ).toBe(true);
    }

    for (const group of groups) {
      const section = page.locator(group.headingId).locator("xpath=ancestor::section[1]");
      const cards = section
        .locator("article")
        .first()
        .locator("xpath=..")
        .locator(":scope > article");
      await expect(cards).toHaveCount(group.count);
      expect(
        await cards
          .first()
          .locator("xpath=..")
          .evaluate(
            (grid) => getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length,
          ),
      ).toBe(2);
    }

    for (const width of [768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(200);

      for (const lines of [featureDescriptionLines, fitDescriptionLines]) {
        expect(
          (
            await lines.evaluateAll((items) => items.map((item) => getComputedStyle(item).display))
          ).every((display) => display === "inline"),
        ).toBe(true);
      }

      for (const group of groups) {
        const section = page.locator(group.headingId).locator("xpath=ancestor::section[1]");
        const grid = section.locator("article").first().locator("xpath=..");
        expect(
          await grid.evaluate(
            (element) =>
              getComputedStyle(element).gridTemplateColumns.split(" ").filter(Boolean).length,
          ),
        ).toBe(1);
      }

      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(1);
    }
  }
});
test("CubeON Operating Levels and Deployment cards display 1x3 at 1024px and stack vertically at narrower viewports", async ({
  page,
}) => {
  test.setTimeout(90_000);

  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/solution-cubeon`);

    for (const headingId of ["#cubeon-levels-title", "#cubeon-deployment-title"]) {
      // 1024px: 1x3 row layout (cards side by side horizontally)
      await page.setViewportSize({ width: 1024, height: 900 });
      await page.waitForTimeout(200);
      const section = page.locator(headingId).locator("xpath=ancestor::section[1]");
      const cards = section.locator("article");
      await expect(cards).toHaveCount(3);

      const box0_1024 = await cards.nth(0).boundingBox();
      const box1_1024 = await cards.nth(1).boundingBox();
      const box2_1024 = await cards.nth(2).boundingBox();

      expect(box0_1024).not.toBeNull();
      expect(box1_1024).not.toBeNull();
      expect(box2_1024).not.toBeNull();

      // Side-by-side: all cards share the same y position
      expect(Math.abs(box0_1024!.y - box1_1024!.y)).toBeLessThanOrEqual(2);
      expect(Math.abs(box1_1024!.y - box2_1024!.y)).toBeLessThanOrEqual(2);
      // Increasing x positions
      expect(box0_1024!.x).toBeLessThan(box1_1024!.x);
      expect(box1_1024!.x).toBeLessThan(box2_1024!.x);

      // 768px: vertical stack layout
      await page.setViewportSize({ width: 768, height: 900 });
      await page.waitForTimeout(200);
      const box0_768 = await cards.nth(0).boundingBox();
      const box1_768 = await cards.nth(1).boundingBox();
      const box2_768 = await cards.nth(2).boundingBox();

      expect(box0_768!.y).toBeLessThan(box1_768!.y);
      expect(box1_768!.y).toBeLessThan(box2_768!.y);

      // 390px: mobile vertical stack layout
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(200);
      const box0_390 = await cards.nth(0).boundingBox();
      const box1_390 = await cards.nth(1).boundingBox();
      const box2_390 = await cards.nth(2).boundingBox();

      expect(box0_390!.y).toBeLessThan(box1_390!.y);
      expect(box1_390!.y).toBeLessThan(box2_390!.y);

      // 1440px: desktop 1x3 row layout
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.waitForTimeout(200);
      const box0_1440 = await cards.nth(0).boundingBox();
      const box1_1440 = await cards.nth(1).boundingBox();
      const box2_1440 = await cards.nth(2).boundingBox();

      expect(Math.abs(box0_1440!.y - box1_1440!.y)).toBeLessThanOrEqual(2);
      expect(Math.abs(box1_1440!.y - box2_1440!.y)).toBeLessThanOrEqual(2);
      expect(box0_1440!.x).toBeLessThan(box1_1440!.x);
      expect(box1_1440!.x).toBeLessThan(box2_1440!.x);
    }
  }
});

test("CubeON Product Structure displays 2x2 at tablet widths and stacks at 768px", async ({
  page,
}) => {
  test.setTimeout(90_000);

  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/solution-cubeon`);
    const section = page.locator("#cubeon-structure-title").locator("xpath=ancestor::section[1]");
    const cards = section.locator("article");
    await expect(cards).toHaveCount(4);

    for (const width of [1440, 1024]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(200);
      const boxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );

      expect(Math.abs(boxes[0].y - boxes[1].y)).toBeLessThanOrEqual(2);
      expect(Math.abs(boxes[2].y - boxes[3].y)).toBeLessThanOrEqual(2);
      expect(boxes[0].x).toBeLessThan(boxes[1].x);
      expect(boxes[2].x).toBeLessThan(boxes[3].x);
      expect(boxes[0].y).toBeLessThan(boxes[2].y);
    }

    for (const width of [768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(200);
      const boxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );

      expect(boxes[0].y).toBeLessThan(boxes[1].y);
      expect(boxes[1].y).toBeLessThan(boxes[2].y);
      expect(boxes[2].y).toBeLessThan(boxes[3].y);
    }
  }
});

test("QData uses dense tablet grids and compact feature slides", async ({ page }) => {
  test.setTimeout(90_000);

  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/solution-dataq`);

    for (const { headingId, count } of [
      { headingId: "#qdata-intro-title", count: 4 },
      { headingId: "#qdata-overview-title", count: 4 },
      { headingId: "#qdata-standards-title", count: 6 },
    ]) {
      const section = page.locator(headingId).locator("xpath=ancestor::section[1]");
      const cards = section.locator("article");
      await expect(cards).toHaveCount(count);

      await page.setViewportSize({ width: 1024, height: 900 });
      await page.waitForTimeout(200);
      const tabletBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      expect(Math.abs(tabletBoxes[0].y - tabletBoxes[1].y)).toBeLessThanOrEqual(2);
      expect(tabletBoxes[0].x).toBeLessThan(tabletBoxes[1].x);
      expect(tabletBoxes[0].y).toBeLessThan(tabletBoxes[2].y);

      await page.setViewportSize({ width: 768, height: 900 });
      await page.waitForTimeout(200);
      const mobileBoxes = await cards.evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
      for (let index = 1; index < mobileBoxes.length; index += 1) {
        expect(mobileBoxes[index - 1].y).toBeLessThan(mobileBoxes[index].y);
      }
    }

    const pipeline = page.locator("#qdata-pipeline-title").locator("xpath=ancestor::section[1]");
    const pipelineCards = pipeline.locator("article");
    await expect(pipelineCards).toHaveCount(5);

    await page.setViewportSize({ width: 1024, height: 900 });
    await page.waitForTimeout(200);
    for (const card of await pipelineCards.all()) {
      const items = card.locator(":scope > div:nth-child(2) > div");
      expect(await items.count()).toBeGreaterThanOrEqual(3);
      const boxes = await items.evaluateAll((elements) =>
        elements.map((element) => element.getBoundingClientRect().toJSON()),
      );
      expect(Math.abs(boxes[0].y - boxes[1].y)).toBeLessThanOrEqual(2);
      expect(boxes[0].x).toBeLessThan(boxes[1].x);
    }

    await page.setViewportSize({ width: 768, height: 900 });
    await page.waitForTimeout(200);
    for (const card of await pipelineCards.all()) {
      const boxes = await card
        .locator(":scope > div:nth-child(2) > div")
        .evaluateAll((elements) =>
          elements.map((element) => element.getBoundingClientRect().toJSON()),
        );
      for (let index = 1; index < boxes.length; index += 1) {
        expect(boxes[index - 1].y).toBeLessThan(boxes[index].y);
      }
    }

    const featureSection = page
      .locator("#qdata-features-title")
      .locator("xpath=ancestor::section[1]");
    const firstFeature = featureSection.locator("article").first();

    for (const width of [1024, 768, 500]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(200);
      await expect(firstFeature).toHaveCSS("width", "455px");
    }

    await page.setViewportSize({ width: 499, height: 900 });
    await page.waitForTimeout(200);
    expect((await firstFeature.boundingBox())!.width).toBeLessThan(455);

    for (const width of [1440, 1024, 768, 500, 499, 390]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(1);
    }
  }
});
