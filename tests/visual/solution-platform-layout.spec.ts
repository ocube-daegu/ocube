import { expect, test } from "@playwright/test";
import { expectSectionContains, preparePage } from "./helpers/locale-layout";

test("English CubeOn keeps centered descriptions and 48px card bottoms", async ({ page }) => {
  await page.setViewportSize({ width: 1373, height: 1000 });
  await preparePage(page, "/en/solution-cubeon");
  const sections = [
    page.locator("#cubeon-features-title").locator("xpath=ancestor::section[1]"),
    page.locator("#cubeon-architecture"),
    page.locator("#cubeon-structure-title").locator("xpath=ancestor::section[1]"),
  ];
  for (const section of sections) {
    const cards = section.locator("article");
    await expect(cards.first()).toBeVisible();
    const paddings = await cards.evaluateAll((items) =>
      items.map((item) => Number.parseFloat(getComputedStyle(item).paddingBottom)),
    );
    expect(paddings.every((padding) => Math.abs(padding - 48) < 0.1)).toBe(true);
    await expectSectionContains(section, cards.last());
  }
  for (const headingId of [
    "#cubeon-features-title",
    "#cubeon-structure-title",
    "#cubeon-fit-title",
  ]) {
    const heading = page.locator(headingId).locator("xpath=..");
    const description = heading.locator("div").last();
    await expect(description).toHaveCSS("text-align", "center");
    const [headingBox, descriptionBox] = await Promise.all([
      heading.boundingBox(),
      description.boundingBox(),
    ]);
    expect(headingBox).not.toBeNull();
    expect(descriptionBox).not.toBeNull();
    expect(descriptionBox!.width).toBeLessThanOrEqual(901);
    const descriptionOverflow = await description.evaluate((element) => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }));
    expect(descriptionOverflow.scrollWidth).toBeLessThanOrEqual(
      descriptionOverflow.clientWidth + 1,
    );
    await expect(description.locator("span").first()).toHaveCSS("white-space", "normal");
    expect(
      Math.abs(
        headingBox!.x + headingBox!.width / 2 - (descriptionBox!.x + descriptionBox!.width / 2),
      ),
    ).toBeLessThanOrEqual(1);
  }
  for (const headingId of ["#cubeon-structure-title", "#cubeon-fit-title"]) {
    const description = page.locator(headingId).locator("xpath=..").locator("div").last();
    const metrics = await description.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        height: element.getBoundingClientRect().height,
        lineHeight: Number.parseFloat(style.lineHeight),
      };
    });
    expect(metrics.height).toBeGreaterThan(metrics.lineHeight * 1.5);
  }

  const structureTitle = page.locator("#cubeon-structure-title");
  const structureTitleMetrics = await structureTitle.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      height: element.getBoundingClientRect().height,
      lineHeight: Number.parseFloat(style.lineHeight),
    };
  });
  expect(structureTitleMetrics.height).toBeLessThanOrEqual(structureTitleMetrics.lineHeight * 1.1);
  await sections[0].screenshot({ path: "tmp/visual-qa/en-solution-cubeon-features.png" });
  await sections[1].screenshot({ path: "tmp/visual-qa/en-solution-cubeon-architecture.png" });
  await sections[2].screenshot({ path: "tmp/visual-qa/en-solution-cubeon-structure.png" });
});

test("English CubeOn feature card descriptions release manual breaks at responsive widths", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 1000 });
  await preparePage(page, "/en/solution-cubeon");

  const section = page.locator("#cubeon-features-title").locator("xpath=ancestor::section[1]");
  const descriptionLines = section.locator("article p > span");
  await expect(descriptionLines).toHaveCount(12);

  for (const width of [1024, 768, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    const cards = section.locator("article");
    const titleAndDescriptionTops = await cards.evaluateAll((items) =>
      items.map((item) => {
        const cardTop = item.getBoundingClientRect().top;
        return {
          title: item.querySelector("h3")!.getBoundingClientRect().top - cardTop,
          description: item.querySelector("p")!.getBoundingClientRect().top - cardTop,
        };
      }),
    );
    expect(Math.max(...titleAndDescriptionTops.map(({ title }) => title))).toBeCloseTo(
      Math.min(...titleAndDescriptionTops.map(({ title }) => title)),
      0,
    );
    expect(Math.max(...titleAndDescriptionTops.map(({ description }) => description))).toBeCloseTo(
      Math.min(...titleAndDescriptionTops.map(({ description }) => description)),
      0,
    );
    expect(
      await descriptionLines.evaluateAll((items) =>
        items.every((item) => getComputedStyle(item).display === "inline"),
      ),
    ).toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(1);
  }

  await page.setViewportSize({ width: 1440, height: 1000 });
  expect(
    await descriptionLines.evaluateAll((items) =>
      items.every((item) => getComputedStyle(item).display === "block"),
    ),
  ).toBe(true);

  await page.setViewportSize({ width: 1024, height: 1000 });
  await preparePage(page, "/ko/solution-cubeon");
  expect(
    await page
      .locator("#cubeon-features-title")
      .locator("xpath=ancestor::section[1]")
      .locator("article p > span")
      .evaluateAll((items) => items.every((item) => getComputedStyle(item).display === "block")),
  ).toBe(true);
});

test("Korean CubeOn retains its locale layout", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await preparePage(page, "/ko/solution-cubeon");
  const overview = page.locator("#cubeon-overview-title").locator("xpath=ancestor::section[1]");
  const overviewIcons = overview.locator("article img");
  await expect(overviewIcons).toHaveCount(4);
  const iconMetrics = await overviewIcons.evaluateAll((images) =>
    images.map((image) => ({
      src: image.getAttribute("src"),
      width: image.getBoundingClientRect().width,
      naturalWidth: (image as HTMLImageElement).naturalWidth,
    })),
  );
  expect(iconMetrics.map(({ src }) => src)).toEqual([
    "/assets/solution-cubeon/overview-connect.png",
    "/assets/solution-cubeon/overview-knowledge.png",
    "/assets/solution-cubeon/overview-model.png",
    "/assets/solution-cubeon/overview-execute.png",
  ]);
  expect(iconMetrics.map(({ width }) => width)).toEqual([56, 56, 56, 56]);
  expect(iconMetrics.every(({ naturalWidth }) => naturalWidth === 192)).toBe(true);
  const productStructure = page.locator("#cubeon-fit-title").locator("xpath=ancestor::section[1]");
  await expect(productStructure.locator("article img")).toHaveCount(0);
  const productStructureMetrics = await productStructure.evaluate((section) => {
    const sectionRect = section.getBoundingClientRect();
    const grid = section.querySelector("article")?.parentElement;
    return {
      height: sectionRect.height,
      background: getComputedStyle(section).backgroundColor,
      gridTop: grid ? grid.getBoundingClientRect().top - sectionRect.top : 0,
      cards: Array.from(section.querySelectorAll("article")).map((card) => {
        const cardRect = card.getBoundingClientRect();
        const titleRect = card.querySelector("h3")!.getBoundingClientRect();
        return {
          width: cardRect.width,
          height: cardRect.height,
          padding: getComputedStyle(card).padding,
          titleOffset: titleRect.left - cardRect.left,
        };
      }),
    };
  });
  expect(productStructureMetrics.height).toBe(937);
  expect(productStructureMetrics.background).toBe("rgb(41, 98, 231)");
  expect(productStructureMetrics.gridTop).toBeCloseTo(426, 0);
  expect(productStructureMetrics.cards).toEqual(
    Array.from({ length: 4 }, () => ({
      width: 625,
      height: 169,
      padding: "40px",
      titleOffset: 40,
    })),
  );
  await productStructure.screenshot({
    path: "tmp/visual-qa/ko-solution-cubeon-product-structure.png",
  });
  await overview.screenshot({ path: "tmp/visual-qa/ko-solution-cubeon-overview-icons.png" });

  for (const width of [1024, 768, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
    expect(
      await overviewIcons.evaluateAll((images) =>
        images.every((image) => (image as HTMLImageElement).naturalWidth === 192),
      ),
    ).toBe(true);
  }
  for (const headingId of [
    "#cubeon-features-title",
    "#cubeon-structure-title",
    "#cubeon-fit-title",
  ]) {
    await expect(page.locator(headingId)).toBeVisible();
  }
  await page
    .locator("#cubeon-features-title")
    .locator("xpath=ancestor::section[1]")
    .screenshot({ path: "tmp/visual-qa/ko-solution-cubeon-features.png" });
});
test("Korean QDrive overview matches the Figma card icons and surface colors", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await preparePage(page, "/ko/solution-qdrive");

  const overview = page.locator("#qdrive-overview-title").locator("xpath=ancestor::section[1]");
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
          radius: getComputedStyle(card).borderRadius,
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
    metrics.cards.map(({ width, height, padding, background, radius }) => ({
      width,
      height,
      padding,
      background,
      radius,
    })),
  ).toEqual(
    Array.from({ length: 4 }, () => ({
      width: 625,
      height: 169,
      padding: "40px",
      background: "rgb(255, 255, 255)",
      radius: "8px",
    })),
  );
  expect(metrics.cards.map(({ imageWidth }) => imageWidth)).toEqual([56, 56, 56, 56]);
  expect(metrics.cards.map(({ imageHeight }) => imageHeight)).toEqual([56, 56, 56, 56]);
  expect(metrics.cards.map(({ src }) => src)).toEqual([
    "/assets/solution-qdrive/overview-vehicle-data.png",
    "/assets/solution-qdrive/overview-driving-safety.png",
    "/assets/solution-qdrive/overview-energy-charging.png",
    "/assets/solution-qdrive/overview-carbon-emissions.png",
  ]);
  expect(metrics.cards.every(({ naturalWidth }) => naturalWidth === 224)).toBe(true);

  await overview.screenshot({ path: "tmp/visual-qa/ko-solution-qdrive-overview.png" });

  for (const locale of ["ko", "en"]) {
    await preparePage(page, "/" + locale + "/solution-qdrive");
    for (const width of [1024, 768, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    }
  }
});
test("Korean QDrive ideal-use cards match the Figma layout", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await preparePage(page, "/ko/solution-qdrive");

  const section = page.locator("#qdrive-fit-title").locator("xpath=ancestor::section[1]");
  const cards = section.locator("article");
  const icons = cards.locator("img");
  await expect(cards).toHaveCount(4);
  await expect(icons).toHaveCount(4);
  await section.scrollIntoViewIfNeeded();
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

  const metrics = await section.evaluate((element) => {
    const sectionRect = element.getBoundingClientRect();
    const grid = element.querySelector("article")?.parentElement;
    return {
      height: sectionRect.height,
      background: getComputedStyle(element).backgroundColor,
      gridTop: grid ? grid.getBoundingClientRect().top - sectionRect.top : 0,
      rowGap: grid ? getComputedStyle(grid).rowGap : "",
      columnGap: grid ? getComputedStyle(grid).columnGap : "",
      cards: Array.from(element.querySelectorAll("article")).map((card) => {
        const rect = card.getBoundingClientRect();
        const image = card.querySelector("img")!;
        const imageRect = image.getBoundingClientRect();
        return {
          width: rect.width,
          height: rect.height,
          padding: getComputedStyle(card).padding,
          background: getComputedStyle(card).backgroundColor,
          radius: getComputedStyle(card).borderRadius,
          imageWidth: imageRect.width,
          imageHeight: imageRect.height,
          src: image.getAttribute("src"),
        };
      }),
    };
  });

  expect(metrics.height).toBeGreaterThanOrEqual(943);
  expect(metrics.height).toBeLessThanOrEqual(944);
  expect(metrics.background).toBe("rgb(231, 240, 252)");
  expect(metrics.gridTop).toBeGreaterThanOrEqual(425);
  expect(metrics.gridTop).toBeLessThanOrEqual(426);
  expect(metrics.rowGap).toBe("30px");
  expect(metrics.columnGap).toBe("30px");
  expect(metrics.cards).toEqual(
    Array.from({ length: 4 }, () => ({
      width: 625,
      height: 169,
      padding: "40px",
      background: "rgb(255, 255, 255)",
      radius: "8px",
      imageWidth: 56,
      imageHeight: 56,
      src: expect.any(String),
    })),
  );
  expect(metrics.cards.map(({ src }) => src)).toEqual([
    "/assets/solution-qdrive/fit-public-transit.png",
    "/assets/solution-qdrive/fit-logistics.png",
    "/assets/solution-qdrive/fit-rental-fleet.png",
    "/assets/solution-qdrive/fit-ev-fleet.png",
  ]);

  for (const locale of ["ko", "en"]) {
    await preparePage(page, "/" + locale + "/solution-qdrive");
    for (const width of [1024, 768, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(1);
    }
  }
});
test("English QDrive Features descriptions wrap naturally without manual breaks", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-qdrive");

  const section = page.locator("#qdrive-features-title").locator("xpath=ancestor::section[1]");
  const descriptions = section.locator("h3 + p");
  await expect(descriptions).toHaveCount(6);
  await expect(descriptions.first()).toBeVisible();

  const textAlignments = await section
    .locator("h3, h3 + p, dl dt, dl dd")
    .evaluateAll((items) => items.map((item) => getComputedStyle(item).textAlign));
  expect(textAlignments.every((alignment) => alignment === "left")).toBe(true);

  const reversedRowOffsets = await section.locator("h3").evaluateAll((items) =>
    items.slice(3).map((title) => {
      const copy = title.parentElement!;
      const row = copy.parentElement!;
      return Math.abs(copy.getBoundingClientRect().left - row.getBoundingClientRect().left);
    }),
  );
  expect(reversedRowOffsets.every((offset) => offset <= 1)).toBe(true);

  for (const description of await descriptions.all()) {
    await expect(description.locator(":scope > span")).toHaveCount(1);
    const overflow = await description.evaluate(
      (element) => element.scrollWidth - element.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  }

  await section.screenshot({ path: "tmp/visual-qa/en-solution-qdrive-features.png" });
});

test("QDrive Standards table preserves the Figma column surfaces", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/ko/solution-qdrive");

  const section = page.locator("#qdrive-standards-title").locator("xpath=ancestor::section[1]");
  await expect(section).toHaveCSS("background-color", "rgb(250, 251, 253)");
  const headerCells = section.locator("thead th");
  const firstRowCells = section.locator("tbody tr").first().locator("th, td");
  await expect(headerCells).toHaveCount(4);
  await expect(firstRowCells).toHaveCount(4);

  const headerColors = await headerCells.evaluateAll((items) =>
    items.map((item) => getComputedStyle(item).backgroundColor),
  );
  const bodyColors = await firstRowCells.evaluateAll((items) =>
    items.map((item) => getComputedStyle(item).backgroundColor),
  );

  expect(headerColors).toEqual([
    "rgb(245, 246, 249)",
    "rgb(41, 98, 231)",
    "rgb(245, 246, 249)",
    "rgb(245, 246, 249)",
  ]);
  expect(bodyColors).toEqual([
    "rgb(255, 255, 255)",
    "rgb(245, 246, 249)",
    "rgb(255, 255, 255)",
    "rgb(255, 255, 255)",
  ]);

  await section.screenshot({ path: "tmp/visual-qa/ko-solution-qdrive-standards.png" });
});

test("English QDrive preserves 36px impact card bottoms", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-qdrive");

  const section = page.locator("#qdrive-impact-title").locator("xpath=ancestor::section[1]");
  const cards = section.locator("article");
  await expect(cards).toHaveCount(4);
  const cardHeights = await cards.evaluateAll((items) =>
    items.map((item) => item.getBoundingClientRect().height),
  );
  expect(Math.max(...cardHeights) - Math.min(...cardHeights)).toBeLessThanOrEqual(1);
  for (const card of await cards.all()) {
    await expect(card).toHaveCSS("padding-bottom", "36px");
    const bottomGap = await card.evaluate((element) => {
      const description = element.querySelector(":scope > p");
      const range = document.createRange();
      range.selectNodeContents(description!);
      const textRects = Array.from(range.getClientRects()).filter((rect) => rect.height > 0);
      const lastTextBottom = Math.max(...textRects.map((rect) => rect.bottom));
      return element.getBoundingClientRect().bottom - lastTextBottom;
    });
    expect(bottomGap).toBeGreaterThanOrEqual(35.5);
  }
  await expectSectionContains(section, cards.last());
  await section.screenshot({ path: "tmp/visual-qa/en-solution-qdrive-impact.png" });
});

test("English EVCP Predicting faults overview copy wraps without a manual break", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-evcp");

  const section = page.locator("#evcp-overview-title").locator("xpath=ancestor::section[1]");
  const description = section.locator("article").nth(1).locator("div > span");
  await expect(description).toHaveCount(1);
  await expect(description.first()).toBeVisible();

  const overflow = await description
    .first()
    .evaluate((element) => element.scrollWidth - element.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
test("EVCP overview matches Figma card surfaces and icon mapping", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/ko/solution-evcp");

  const section = page.locator("#evcp-overview-title").locator("xpath=ancestor::section[1]");
  await expect(section).toHaveCSS("background-color", "rgb(245, 246, 249)");
  const cards = section.locator("article");
  await expect(cards).toHaveCount(4);
  await expect(cards.first()).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(cards.first()).toHaveCSS("border-radius", "8px");
  const metrics = await cards.evaluateAll((elements) =>
    elements.map((element) => {
      const box = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        width: box.width,
        height: box.height,
        padding: style.padding,
      };
    }),
  );
  expect(
    metrics.every(
      ({ width, height, padding }) =>
        Math.abs(width - 625) <= 1 && Math.abs(height - 169) <= 1 && padding === "40px",
    ),
  ).toBe(true);
  await section.scrollIntoViewIfNeeded();
  await expect(section.locator("img")).toHaveCount(4);
  expect(
    await section
      .locator("img")
      .evaluateAll((images) =>
        images.every(
          (image) =>
            (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
        ),
      ),
  ).toBe(true);
  await expect(section.locator("img").nth(0)).toHaveAttribute(
    "src",
    /solution-evcp\/overview-charger/,
  );
  await expect(section.locator("img").nth(1)).toHaveAttribute(
    "src",
    /solution-evcp\/overview-ai-anomaly/,
  );
  await expect(section.locator("img").nth(2)).toHaveAttribute(
    "src",
    /solution-evcp\/overview-payment/,
  );
  await expect(section.locator("img").nth(3)).toHaveAttribute(
    "src",
    /solution-evcp\/overview-energy/,
  );
  await expectSectionContains(section, cards.last());
});
test("EVCP ideal use cases matches the Figma card grid", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/ko/solution-evcp");

  const section = page.locator("#evcp-fit-title").locator("xpath=ancestor::section[1]");
  await expect(section).toHaveCSS("background-color", "rgb(231, 240, 252)");
  const grid = section.locator("article").first().locator("xpath=..");
  await expect(grid).toHaveCSS("margin-top", "100px");
  const cards = section.locator("article");
  await expect(cards).toHaveCount(4);
  const metrics = await cards.evaluateAll((elements) =>
    elements.map((element) => {
      const box = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        width: box.width,
        height: box.height,
        padding: style.padding,
        background: style.backgroundColor,
        radius: style.borderRadius,
      };
    }),
  );
  expect(
    metrics.every(
      ({ width, height, padding, background, radius }) =>
        Math.abs(width - 625) <= 1 &&
        Math.abs(height - 169) <= 1 &&
        padding === "40px" &&
        background === "rgb(255, 255, 255)" &&
        radius === "8px",
    ),
  ).toBe(true);
  await section.scrollIntoViewIfNeeded();
  await expect(section.locator("img")).toHaveCount(4);
  expect(
    await section
      .locator("img")
      .evaluateAll((images) =>
        images.every(
          (image) =>
            (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0,
        ),
      ),
  ).toBe(true);
  await expect(section.locator("img").nth(0)).toHaveAttribute(
    "src",
    /solution-evcp\/fit-new-business/,
  );
  await expect(section.locator("img").nth(1)).toHaveAttribute(
    "src",
    /solution-evcp\/fit-multi-vendor/,
  );
  await expect(section.locator("img").nth(2)).toHaveAttribute("src", /solution-evcp\/fit-scale-up/);
  await expect(section.locator("img").nth(3)).toHaveAttribute(
    "src",
    /solution-evcp\/fit-own-brand/,
  );
  await expectSectionContains(section, cards.last());
});
test("English EVCP reference cards share a height and lower the module description", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-evcp");

  const section = page.locator("#evcp-reference-title").locator("xpath=ancestor::section[1]");
  const cards = section.locator("article").filter({ has: page.locator("dl") });
  await expect(cards).toHaveCount(2);
  await expect(cards.first()).toBeVisible();

  const [leftCardBox, rightCardBox, leftDetailsBox, rightDetailsBox] = await Promise.all([
    cards.nth(0).boundingBox(),
    cards.nth(1).boundingBox(),
    cards.nth(0).locator("dl").boundingBox(),
    cards.nth(1).locator("dl").boundingBox(),
  ]);
  expect(leftCardBox).not.toBeNull();
  expect(rightCardBox).not.toBeNull();
  expect(leftDetailsBox).not.toBeNull();
  expect(rightDetailsBox).not.toBeNull();
  expect(Math.abs(leftCardBox!.height - rightCardBox!.height)).toBeLessThanOrEqual(1);
  expect(rightDetailsBox!.y - rightCardBox!.y).toBeGreaterThan(
    leftDetailsBox!.y - leftCardBox!.y + 27,
  );
});
test("English EVCP wraps heading copy and preserves 40px reference card bottoms", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/en/solution-evcp");

  for (const headingId of [
    "#evcp-intro-title",
    "#evcp-overview-title",
    "#evcp-architecture-title",
    "#evcp-fit-title",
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

  const architectureDescription = page
    .locator("#evcp-architecture-title")
    .locator("xpath=..")
    .locator(":scope > div");
  const architectureDescriptionMetrics = await architectureDescription.evaluate((element) => ({
    height: element.getBoundingClientRect().height,
    lineHeight: Number.parseFloat(getComputedStyle(element).lineHeight),
  }));
  expect(architectureDescriptionMetrics.height).toBeGreaterThan(
    architectureDescriptionMetrics.lineHeight * 1.5,
  );

  const architectureSection = page
    .locator("#evcp-architecture-title")
    .locator("xpath=ancestor::section[1]");
  const architectureCards = architectureSection.locator("article");
  await expect(architectureCards).toHaveCount(4);
  const architectureCardMetrics = await architectureCards.evaluateAll((cards) =>
    cards.map((card) => {
      const description = card.querySelector(":scope > p")!;
      const range = document.createRange();
      range.selectNodeContents(description);
      const textRects = Array.from(range.getClientRects()).filter((rect) => rect.height > 0);
      const lastTextBottom = Math.max(...textRects.map((rect) => rect.bottom));
      return {
        bottomGap: card.getBoundingClientRect().bottom - lastTextBottom,
        descriptionClientHeight: description.clientHeight,
        descriptionScrollHeight: description.scrollHeight,
      };
    }),
  );
  const architectureBottomGaps = architectureCardMetrics.map((item) => item.bottomGap);
  expect(
    Math.max(...architectureBottomGaps) - Math.min(...architectureBottomGaps),
  ).toBeLessThanOrEqual(1);
  expect(
    architectureCardMetrics.every(
      (item) => item.descriptionScrollHeight <= item.descriptionClientHeight + 1,
    ),
  ).toBe(true);
  await expectSectionContains(architectureSection, architectureCards.last());

  const operationsHeading = page.locator("#evcp-operations-title").locator("xpath=..");
  const operationsDescription = operationsHeading.locator(":scope > div");
  await expect(operationsDescription.locator("span").first()).toHaveCSS("white-space", "normal");
  const operationMetrics = await operationsHeading.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
    descriptionClientWidth: element.querySelector(":scope > div")?.clientWidth ?? 0,
    descriptionScrollWidth: element.querySelector(":scope > div")?.scrollWidth ?? 0,
  }));
  expect(operationMetrics.scrollWidth).toBeLessThanOrEqual(operationMetrics.clientWidth + 1);
  expect(operationMetrics.descriptionScrollWidth).toBeLessThanOrEqual(
    operationMetrics.descriptionClientWidth + 1,
  );

  const reference = page.locator("#evcp-reference-title").locator("xpath=ancestor::section[1]");
  const caseCards = reference.locator("article").filter({ has: page.locator("dl") });
  await expect(caseCards).toHaveCount(2);
  for (const card of await caseCards.all()) {
    await expect(card).toHaveCSS("padding-bottom", "40px");
    const [cardBox, lastDetailBox] = await Promise.all([
      card.boundingBox(),
      card.locator("dd").last().boundingBox(),
    ]);
    expect(cardBox).not.toBeNull();
    expect(lastDetailBox).not.toBeNull();
    expect(
      cardBox!.y + cardBox!.height - (lastDetailBox!.y + lastDetailBox!.height),
    ).toBeGreaterThanOrEqual(39.5);
  }
  await expectSectionContains(reference, caseCards.last());
  await page
    .locator("#evcp-overview-title")
    .locator("xpath=ancestor::section[1]")
    .screenshot({ path: "tmp/visual-qa/en-solution-evcp-overview.png" });
  await page.locator("#evcp-operations").screenshot({
    path: "tmp/visual-qa/en-solution-evcp-operations.png",
  });
  await page
    .locator("#evcp-architecture-title")
    .locator("xpath=ancestor::section[1]")
    .screenshot({ path: "tmp/visual-qa/en-solution-evcp-architecture.png" });
  await reference.screenshot({ path: "tmp/visual-qa/en-solution-evcp-reference.png" });
});

test("QDrive Business Impact and Ideal Use Cases use 2x2 tablet grids", async ({ page }) => {
  test.setTimeout(90_000);

  const groups = ["#qdrive-impact-title", "#qdrive-fit-title"] as const;

  for (const locale of ["ko", "en"] as const) {
    await page.setViewportSize({ width: 1024, height: 900 });
    await preparePage(page, `/${locale}/solution-qdrive`);

    for (const headingId of groups) {
      const section = page.locator(headingId).locator("xpath=ancestor::section[1]");
      const grid = section.locator("article").first().locator("xpath=..");
      const cards = grid.locator(":scope > article");
      await expect(cards).toHaveCount(4);
      expect(
        await grid.evaluate(
          (element) =>
            getComputedStyle(element).gridTemplateColumns.split(" ").filter(Boolean).length,
        ),
      ).toBe(2);
    }

    const fitSection = page.locator("#qdrive-fit-title").locator("xpath=ancestor::section[1]");
    const fitTitles = fitSection.locator("article h3");
    const fitDescriptionLines = fitSection.locator("article p > span");
    expect(
      (
        await fitTitles.evaluateAll((items) =>
          items.map((item) => getComputedStyle(item).textAlign),
        )
      ).every((alignment) => alignment === "left"),
    ).toBe(true);
    expect(
      (
        await fitDescriptionLines.evaluateAll((items) =>
          items.map((item) => getComputedStyle(item).display),
        )
      ).every((display) => display === "inline"),
    ).toBe(true);

    for (const width of [768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(200);

      expect(
        (
          await fitTitles.evaluateAll((items) =>
            items.map((item) => getComputedStyle(item).textAlign),
          )
        ).every((alignment) => alignment === "left"),
      ).toBe(true);
      expect(
        (
          await fitDescriptionLines.evaluateAll((items) =>
            items.map((item) => getComputedStyle(item).display),
          )
        ).every((display) => display === "inline"),
      ).toBe(true);

      for (const headingId of groups) {
        const section = page.locator(headingId).locator("xpath=ancestor::section[1]");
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

test("EVCP operation card descriptions release manual breaks at responsive widths", async ({
  page,
}) => {
  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/solution-evcp`);
    const lines = page.locator(
      "#evcp-operations [data-solution-progress-item] > div:first-child > p > span",
    );

    for (const width of [1024, 768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(200);
      expect(await lines.count()).toBeGreaterThan(0);
      expect(
        (
          await lines.evaluateAll((items) => items.map((item) => getComputedStyle(item).display))
        ).every((display) => display === "inline"),
      ).toBe(true);
    }
  }
});
test("solution feature slides use the compact tablet width", async ({ page }) => {
  test.setTimeout(90_000);

  for (const { route, sectionId } of [
    { route: "/ko/solution-cubeon", sectionId: "#cubeon-features-title" },
    { route: "/en/solution-cubeon", sectionId: "#cubeon-features-title" },
    { route: "/ko/solution-qdrive", sectionId: "#qdrive-features-title" },
    { route: "/en/solution-qdrive", sectionId: "#qdrive-features-title" },
    { route: "/ko/solution-traffic", sectionId: "#qvision-features-title" },
    { route: "/en/solution-traffic", sectionId: "#qvision-features-title" },
  ]) {
    await preparePage(page, route);
    const section = page.locator(sectionId).locator("xpath=ancestor::section[1]");
    const firstCard = section.locator("[data-solution-carousel-item]").first();

    for (const width of [1024, 768, 500]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(200);
      await expect(firstCard).toBeVisible();
      await expect(firstCard).toHaveCSS("width", "455px");
    }

    await page.setViewportSize({ width: 499, height: 900 });
    await page.waitForTimeout(200);
    expect((await firstCard.boundingBox())!.width).toBeLessThan(455);

    for (const width of [1024, 768, 500, 499, 390]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(1);
    }
  }
});

test("solution carousel progress reaches the end of the bar", async ({ page }) => {
  test.setTimeout(90_000);

  for (const { route, sectionId } of [
    { route: "/ko/solution-dataq", sectionId: "#qdata-features-title" },
    { route: "/ko/solution-qdrive", sectionId: "#qdrive-features-title" },
    { route: "/ko/solution-traffic", sectionId: "#qvision-features-title" },
  ]) {
    await page.setViewportSize({ width: 1024, height: 900 });
    await preparePage(page, route);

    const carousel = page
      .locator(sectionId)
      .locator("xpath=ancestor::section[1]")
      .locator("[data-solution-mobile-carousel]");
    const track = carousel.locator("[data-solution-carousel-track]");
    const indicator = carousel.locator("[data-progress]");
    const fill = indicator.locator(":scope > span");
    await expect(track).toBeVisible();

    await expect
      .poll(async () => {
        const maxScrollLeft = await track.evaluate(
          (element) => element.scrollWidth - element.clientWidth,
        );
        const progress = Number(await indicator.getAttribute("data-progress"));
        return maxScrollLeft === 0 ? progress === 1 : progress > 0 && progress < 1;
      })
      .toBe(true);
    const initialMetrics = await track.evaluate((element) => ({
      progress: Number(
        element.parentElement?.querySelector("[data-progress]")?.getAttribute("data-progress"),
      ),
      maxScrollLeft: element.scrollWidth - element.clientWidth,
    }));
    expect(initialMetrics.progress).toBeGreaterThan(0);
    if (initialMetrics.maxScrollLeft > 0) {
      expect(initialMetrics.progress).toBeLessThan(1);
    } else {
      expect(initialMetrics.progress).toBe(1);
    }

    await track.evaluate((element) => {
      element.scrollLeft = element.scrollWidth - element.clientWidth;
      element.dispatchEvent(new Event("scroll"));
    });
    await expect
      .poll(async () => Number(await indicator.getAttribute("data-progress")), { message: route })
      .toBe(1);

    const [indicatorBox, fillBox] = await Promise.all([
      indicator.boundingBox(),
      fill.boundingBox(),
    ]);
    expect(indicatorBox).not.toBeNull();
    expect(fillBox).not.toBeNull();
    expect(Math.abs(indicatorBox!.width - fillBox!.width)).toBeLessThanOrEqual(1);
  }
});
