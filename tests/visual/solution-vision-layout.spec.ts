import { expect, test } from "@playwright/test";
import { expectSectionContains, preparePage } from "./helpers/locale-layout";

test("English QVision wraps headings and preserves requested card bottoms", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-traffic");

  for (const headingId of [
    "#qvision-intro-title",
    "#qvision-overview-title",
    "#qvision-features-title",
    "#qvision-tms-title",
    "#qvision-incident-title",
    "#qvision-fit-title",
  ]) {
    const title = page.locator(headingId);
    await expect(title.locator("span").first()).toHaveCSS("white-space", "normal");
    const metrics = await title.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const headingRect = element.parentElement!.getBoundingClientRect();
      return {
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        headingCenter: headingRect.left + headingRect.width / 2,
        lineCenters: Array.from(range.getClientRects())
          .filter((rect) => rect.width > 0)
          .map((rect) => rect.left + rect.width / 2),
      };
    });
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1);
    for (const center of metrics.lineCenters) {
      expect(Math.abs(center - metrics.headingCenter)).toBeLessThanOrEqual(1);
    }
  }

  const overviewTitle = page.locator("#qvision-overview-title");
  const overviewTitleMetrics = await overviewTitle.evaluate((element) => ({
    height: element.getBoundingClientRect().height,
    lineHeight: Number.parseFloat(getComputedStyle(element).lineHeight),
  }));
  expect(overviewTitleMetrics.height).toBeGreaterThan(overviewTitleMetrics.lineHeight * 1.5);

  for (const headingId of [
    "#qvision-intro-title",
    "#qvision-overview-title",
    "#qvision-tms-title",
    "#qvision-incident-title",
    "#qvision-fit-title",
  ]) {
    const heading = page.locator(headingId).locator("xpath=..");
    const description = heading.locator(":scope > div");
    await expect(description).toHaveCSS("text-align", "center");
    await expect(description.locator("span").first()).toHaveCSS("white-space", "normal");
    const metrics = await description.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const headingRect = element.parentElement!.getBoundingClientRect();
      return {
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        headingCenter: headingRect.left + headingRect.width / 2,
        lineCenters: Array.from(range.getClientRects())
          .filter((rect) => rect.width > 0)
          .map((rect) => rect.left + rect.width / 2),
      };
    });
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1);
    for (const center of metrics.lineCenters) {
      expect(Math.abs(center - metrics.headingCenter)).toBeLessThanOrEqual(1);
    }
  }

  const groups = [
    { headingId: "#qvision-tms-title", count: 6, padding: 36 },
    { headingId: "#qvision-incident-title", count: 3, padding: 40 },
  ] as const;
  for (const group of groups) {
    const section = page.locator(group.headingId).locator("xpath=ancestor::section[1]");
    const cards = section.locator("article");
    await expect(cards).toHaveCount(group.count);
    const heights = await cards.evaluateAll((items) =>
      items.map((item) => item.getBoundingClientRect().height),
    );
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(1);
    for (const card of await cards.all()) {
      await expect(card).toHaveCSS("padding-bottom", `${group.padding}px`);
      const bottomGap = await card.evaluate((element) => {
        const description = element.querySelector(":scope > p");
        const range = document.createRange();
        range.selectNodeContents(description!);
        const textRects = Array.from(range.getClientRects()).filter((rect) => rect.height > 0);
        const lastTextBottom = Math.max(...textRects.map((rect) => rect.bottom));
        return element.getBoundingClientRect().bottom - lastTextBottom;
      });
      expect(bottomGap).toBeGreaterThanOrEqual(group.padding - 0.5);
    }
    await expectSectionContains(section, cards.last());
  }

  const overviewSection = overviewTitle.locator("xpath=ancestor::section[1]");
  await expectSectionContains(overviewSection, overviewSection.locator("article").last());

  const trafficFlowCard = overviewSection.locator("article").filter({ hasText: "Traffic flow" });
  const trafficFlowLines = trafficFlowCard.locator(":scope > div > span");
  await expect(trafficFlowLines).toHaveCount(2);
  await expect(trafficFlowLines.first()).toHaveCSS("display", "inline");
  const trafficFlowLineMetrics = await trafficFlowLines.evaluateAll((lines) => {
    const rects = lines.map((line) => {
      const range = document.createRange();
      range.selectNodeContents(line);
      return Array.from(range.getClientRects()).filter((rect) => rect.width > 0);
    });
    return {
      speedLineTop: rects[0].at(-1)?.top ?? -1,
      continuationLineTop: rects[1][0]?.top ?? -2,
    };
  });
  expect(
    Math.abs(trafficFlowLineMetrics.speedLineTop - trafficFlowLineMetrics.continuationLineTop),
  ).toBeLessThanOrEqual(1);

  const incidentSection = page
    .locator("#qvision-incident-title")
    .locator("xpath=ancestor::section[1]");
  const tags = incidentSection.locator(":scope > div > div:first-child > span");
  await expect(tags).toHaveCount(8);
  for (const tag of await tags.all()) {
    await expect(tag).toHaveCSS("text-align", "center");
  }
  const incidentCards = incidentSection.locator("article");
  for (const card of await incidentCards.all()) {
    await expect(card.locator("h3")).toHaveCSS("text-align", "left");
  }
  await expect(incidentCards.last().locator("p > span")).toHaveCount(1);

  const fitSection = page.locator("#qvision-fit-title").locator("xpath=ancestor::section[1]");
  const fitCards = fitSection.locator("article");
  await expect(fitCards).toHaveCount(4);
  for (const card of await fitCards.all()) {
    await expect(card.locator("h3")).toHaveCSS("text-align", "left");
    await expect(card).toHaveCSS("padding-top", "40px");
    await expect(card).toHaveCSS("padding-bottom", "40px");
    const bottomGap = await card.evaluate((element) => {
      const description = element.querySelector(":scope > p");
      const range = document.createRange();
      range.selectNodeContents(description!);
      const textRects = Array.from(range.getClientRects()).filter((rect) => rect.height > 0);
      return (
        element.getBoundingClientRect().bottom - Math.max(...textRects.map((rect) => rect.bottom))
      );
    });
    expect(bottomGap).toBeGreaterThanOrEqual(39.5);
  }
  await expectSectionContains(fitSection, fitCards.last());
  await page
    .locator("#qvision-overview-title")
    .locator("xpath=ancestor::section[1]")
    .screenshot({ path: "tmp/visual-qa/en-solution-qvision-overview.png" });
  await page
    .locator("#qvision-tms-title")
    .locator("xpath=ancestor::section[1]")
    .screenshot({ path: "tmp/visual-qa/en-solution-qvision-tms.png" });
  await incidentSection.screenshot({ path: "tmp/visual-qa/en-solution-qvision-incident.png" });
});

test("Korean QVision overview uses the Figma card icons", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await preparePage(page, "/ko/solution-traffic");

  const overview = page.locator("#qvision-overview-title").locator("xpath=ancestor::section[1]");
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
  expect(metrics.background).toBe("rgb(245, 246, 249)");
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
      background: "rgb(255, 255, 255)",
    })),
  );
  expect(metrics.cards.map(({ imageWidth, imageHeight }) => [imageWidth, imageHeight])).toEqual([
    [60, 60],
    [60, 60],
    [56, 56],
    [56, 56],
  ]);
  expect(metrics.cards.map(({ src }) => src)).toEqual([
    "/assets/solution-qvision/overview-object-recognition.png",
    "/assets/solution-qvision/overview-traffic-flow.png",
    "/assets/solution-qvision/overview-incident-detection.png",
    "/assets/solution-qvision/overview-control-notification.png",
  ]);
  expect(metrics.cards.every(({ naturalWidth }) => naturalWidth > 0)).toBe(true);

  await overview.screenshot({ path: "tmp/visual-qa/ko-solution-qvision-overview-icons.png" });

  for (const locale of ["ko", "en"]) {
    await preparePage(page, "/" + locale + "/solution-traffic");
    for (const width of [1024, 768, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  }
});
test("Traffic tablet card groups use the requested column layouts", async ({ page }) => {
  test.setTimeout(90_000);

  for (const locale of ["ko", "en"] as const) {
    await page.setViewportSize({ width: 1024, height: 900 });
    await preparePage(page, `/${locale}/solution-traffic`);

    const tmsSection = page.locator("#qvision-tms-title").locator("xpath=ancestor::section[1]");
    const tmsCards = tmsSection.locator("article");
    await expect(tmsCards).toHaveCount(6);
    const tmsRows = [tmsCards.nth(0).locator("xpath=.."), tmsCards.nth(3).locator("xpath=..")];

    const incidentGrid = page
      .locator("#qvision-incident-title")
      .locator("xpath=ancestor::section[1]")
      .locator("article")
      .first()
      .locator("xpath=..");
    const fitGrid = page
      .locator("#qvision-fit-title")
      .locator("xpath=ancestor::section[1]")
      .locator("article")
      .first()
      .locator("xpath=..");
    const featureDescriptionLines = page
      .locator("#qvision-features-title")
      .locator("xpath=ancestor::section[1]")
      .locator("[class*='featureList'] > div > div:last-child > p > span");

    expect(await featureDescriptionLines.count()).toBeGreaterThan(0);
    expect(
      (
        await featureDescriptionLines.evaluateAll((items) =>
          items.map((item) => getComputedStyle(item).display),
        )
      ).every((display) => display === "inline"),
    ).toBe(true);

    for (const grid of [...tmsRows, incidentGrid]) {
      expect(
        await grid.evaluate(
          (element) =>
            getComputedStyle(element).gridTemplateColumns.split(" ").filter(Boolean).length,
        ),
      ).toBe(3);
    }
    expect(
      await fitGrid.evaluate(
        (element) =>
          getComputedStyle(element).gridTemplateColumns.split(" ").filter(Boolean).length,
      ),
    ).toBe(2);

    for (const width of [768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(200);

      expect(
        (
          await featureDescriptionLines.evaluateAll((items) =>
            items.map((item) => getComputedStyle(item).display),
          )
        ).every((display) => display === "inline"),
      ).toBe(true);

      for (const grid of [...tmsRows, incidentGrid, fitGrid]) {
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
