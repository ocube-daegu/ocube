import { expect, test, type Locator } from "@playwright/test";
import { expectSectionContains, preparePage } from "./helpers/locale-layout";

async function expectProjectImages(images: Locator, assetDirectory: string) {
  await expect(images).toHaveCount(3);
  await images.first().scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      images.evaluateAll((items) =>
        items.every(
          (item) => item instanceof HTMLImageElement && item.complete && item.naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);

  const sources = await images.evaluateAll((items) =>
    items.map((item) => item.getAttribute("src")),
  );
  for (const [index, source] of sources.entries()) {
    expect(source).toMatch(
      new RegExp(
        `/_generated/assets/${assetDirectory}/project-case-0${index + 1}\\.[a-f0-9]+\\.webp$`,
      ),
    );
  }
}

test("1024px Home Business centers its heading and Embedded keeps its project description on one line", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 900 });

  for (const locale of ["ko", "en"] as const) {
    await preparePage(page, `/${locale}/index`);
    const title = page.locator("#business h2");
    const description = title.locator("xpath=following-sibling::p[1]");
    await expect(title).toHaveCSS("text-align", "center");
    await expect(description).toHaveCSS("white-space", "normal");
  }

  await preparePage(page, "/en/business-embedded");
  const projects = page.locator("[data-business-projects-section]");
  const description = projects.locator("header p:last-child");
  await expect(description).toHaveText(
    "Projects actually delivered across automotive, factory automation, home IoT and more.",
  );
  const metrics = await description.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return {
      lines: Array.from(range.getClientRects()).filter((rect) => rect.width > 0).length,
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    };
  });
  expect(metrics.lines).toBe(1);
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1);
});

test("English Business SI hero splits into two lines", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 1024, height: 900 },
    { width: 768, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/en/business-si", { waitUntil: "domcontentloaded" });

    const title = page.locator("#si-hero-title");
    await expect(title.locator(":scope > span")).toHaveCount(2);
    await expect(title.locator(":scope > span").nth(0)).toHaveText(
      "We turn customer requirements into stable,",
    );
    await expect(title.locator(":scope > span").nth(1)).toHaveText(
      "connected systems to create more efficient business environments.",
    );
    const overflow = await title.evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  }
});
test("responsive Business WHAT WE DO headings are centered", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const width of [1024, 390]) {
    await page.setViewportSize({ width, height: 900 });

    for (const slug of ["business-ax", "business-embedded", "business-si"] as const) {
      const prefix =
        slug === "business-ax" ? "ax" : slug === "business-embedded" ? "embedded" : "si";
      await page.goto(`/ko/${slug}`, { waitUntil: "domcontentloaded" });

      const title = page.locator(`#${prefix}-what-title`);
      const intro = title.locator("xpath=..");
      const description = title.locator("xpath=following-sibling::p[1]");
      const eyebrow = title.locator("xpath=preceding-sibling::p[1]");

      const metrics = await intro.evaluate((element) => {
        const introRect = element.getBoundingClientRect();
        const heading = element.querySelector("h2")!;
        const headingRect = heading.getBoundingClientRect();
        const paragraphs = Array.from(element.querySelectorAll(":scope > p"));

        return {
          introCenter: introRect.left + introRect.width / 2,
          titleCenter: headingRect.left + headingRect.width / 2,
          titleAlign: getComputedStyle(heading).textAlign,
          paragraphAlign: paragraphs.map((paragraph) => getComputedStyle(paragraph).textAlign),
        };
      });

      expect(metrics.titleAlign).toBe("center");
      expect(metrics.paragraphAlign.every((alignment) => alignment === "center")).toBe(true);
      expect(Math.abs(metrics.titleCenter - metrics.introCenter)).toBeLessThanOrEqual(1);
      await expect(eyebrow).toHaveCSS("text-align", "center");
      await expect(description).toHaveCSS("text-align", "center");
    }
  }
});
test("mobile business AX applications remove card bottoms and keep the desktop reveal", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ko/business-ax", { waitUntil: "networkidle" });

  const section = page.locator("#ax-applications-title").locator("xpath=ancestor::section[1]");
  const grid = section.locator("article").first().locator("xpath=parent::*");
  const cards = section.locator('[data-application-card="secondary"]');

  await expect(grid).toHaveAttribute("data-reveal-ready", "true");
  const before = await grid.evaluate((element) => ({
    opacity: Number(getComputedStyle(element).opacity),
    transform: getComputedStyle(element).transform,
  }));
  expect(before.opacity).toBeLessThan(0.95);
  expect(before.transform).not.toBe("none");

  await section.scrollIntoViewIfNeeded();
  await expect(grid).toHaveAttribute("data-revealed", "true");
  await expect(grid).toHaveCSS("opacity", "1");
  await expect(grid).toHaveCSS("transform", "none");

  const spacing = await cards.evaluateAll((items) =>
    items.map((item) => {
      const style = getComputedStyle(item);
      return {
        minHeight: style.minHeight,
        paddingBottom: style.paddingBottom,
        contentBottom:
          item.getBoundingClientRect().bottom -
          (item.querySelector("p")?.getBoundingClientRect().bottom ??
            item.getBoundingClientRect().bottom),
      };
    }),
  );
  expect(spacing.every(({ minHeight }) => minHeight === "0px")).toBe(true);
  expect(spacing.every(({ paddingBottom }) => paddingBottom === "18px")).toBe(true);
  expect(spacing.every(({ contentBottom }) => contentBottom <= 19)).toBe(true);
});

test("tablet embedded capabilities use the mobile single-column flow", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/ko/business-embedded", { waitUntil: "networkidle" });

  const section = page
    .locator("#embedded-capabilities-title")
    .locator("xpath=ancestor::section[1]");
  const cards = section.locator("[data-embedded-capability]");
  await expect(cards).toHaveCount(3);

  const metrics = await cards.evaluateAll((items) =>
    items.map((card) => {
      const cardRect = card.getBoundingClientRect();
      const title = card.querySelector<HTMLElement>("h3")!;
      const description = card.querySelector<HTMLElement>("p")!;
      return {
        left: cardRect.left,
        top: cardRect.top,
        bottom: cardRect.bottom,
        width: cardRect.width,
        minHeight: getComputedStyle(card).minHeight,
        contentBottom: cardRect.bottom - description.getBoundingClientRect().bottom,
      };
    }),
  );

  expect(metrics.every(({ minHeight }) => minHeight === "0px")).toBe(true);
  expect(
    Math.max(...metrics.map(({ left }) => left)) - Math.min(...metrics.map(({ left }) => left)),
  ).toBeLessThanOrEqual(1);
  expect(
    Math.max(...metrics.map(({ width }) => width)) - Math.min(...metrics.map(({ width }) => width)),
  ).toBeLessThanOrEqual(1);
  expect(metrics[1].top).toBeGreaterThan(metrics[0].bottom);
  expect(metrics[2].top).toBeGreaterThan(metrics[1].bottom);
  expect(metrics.every(({ contentBottom }) => contentBottom >= 27)).toBe(true);
});
test("mobile embedded capabilities reveal upward one card at a time", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ko/business-embedded", { waitUntil: "networkidle" });

  const section = page
    .locator("#embedded-capabilities-title")
    .locator("xpath=ancestor::section[1]");
  const cards = section.locator("[data-embedded-capability]");
  const grid = cards.first().locator("xpath=parent::*");

  await expect(grid).toHaveAttribute("data-reveal-ready", "true");
  const before = await cards.evaluateAll((items) =>
    items.map((item) => {
      const style = getComputedStyle(item);
      return {
        opacity: Number(style.opacity),
        transform: style.transform,
        delay: Number.parseFloat(style.transitionDelay),
      };
    }),
  );
  expect(before.some(({ opacity }) => opacity < 1)).toBe(true);
  expect(before.every(({ transform }) => transform !== "none")).toBe(true);
  expect(before.map(({ delay }) => delay)).toEqual([0, 0.1, 0.2]);

  await section.scrollIntoViewIfNeeded();
  await expect(grid).toHaveAttribute("data-revealed", "true");
  await expect(cards.last()).toHaveCSS("opacity", "1");
  await expect(cards.last()).toHaveCSS("transform", "none");
});
test("mobile SI applications reveal upward with staggered timing", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ko/business-si", { waitUntil: "networkidle" });

  const section = page.locator("#si-applications-title").locator("xpath=ancestor::section[1]");
  const cards = section.locator("[data-si-application]");
  const grid = cards.first().locator("xpath=parent::*");

  await expect(cards).toHaveCount(6);
  await expect(grid).toHaveAttribute("data-reveal-ready", "true");
  const before = await cards.evaluateAll((items) =>
    items.map((item) => {
      const style = getComputedStyle(item);
      return {
        opacity: Number(style.opacity),
        transform: style.transform,
        delay: Number.parseFloat(style.transitionDelay),
      };
    }),
  );
  expect(before.some(({ opacity }) => opacity < 1)).toBe(true);
  expect(before.every(({ transform }) => transform !== "none")).toBe(true);
  expect(before.map(({ delay }) => delay)).toEqual([0, 0.08, 0.16, 0.24, 0.32, 0.4]);

  await section.scrollIntoViewIfNeeded();
  await expect(grid).toHaveAttribute("data-revealed", "true");
  await expect(cards.last()).toHaveCSS("opacity", "1");
  await expect(cards.last()).toHaveCSS("transform", "none");
});
for (const viewportWidth of [1440] as const) {
  for (const locale of ["ko", "en"] as const) {
    for (const slug of ["business-embedded", "business-si", "business-ax"] as const) {
      test(`${viewportWidth}px ${locale}/${slug} uses the shared staggered project card layout`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: viewportWidth, height: 1000 });
        await preparePage(page, `/${locale}/${slug}`);

        const section = page.locator("[data-business-projects-section]");
        const grid = section.locator("[data-business-project]").first().locator("xpath=..");
        const cards = section.locator("[data-business-project]");
        await expect(section).toBeVisible();
        await expect(cards).toHaveCount(3);

        const metrics = await cards.evaluateAll((items) =>
          items.map((item) => {
            const card = item.getBoundingClientRect();
            const image = item.querySelector(":scope > div")?.getBoundingClientRect();
            const list = item.querySelector("ul")?.getBoundingClientRect();
            return {
              top: card.top,
              imageHeight: image?.height ?? 0,
              listBottomGap: list ? card.bottom - list.bottom : -1,
              paddingBottom: Number.parseFloat(getComputedStyle(item).paddingBottom),
            };
          }),
        );

        expect(Math.abs(metrics[0].top - metrics[2].top)).toBeLessThanOrEqual(1);
        expect(Math.abs(metrics[1].top - metrics[0].top - 50)).toBeLessThanOrEqual(1);
        expect(
          Math.max(...metrics.map(({ imageHeight }) => imageHeight)) -
            Math.min(...metrics.map(({ imageHeight }) => imageHeight)),
        ).toBeLessThanOrEqual(1);
        expect(metrics.every(({ paddingBottom }) => Math.abs(paddingBottom - 36) < 0.1)).toBe(true);
        expect(metrics.every(({ listBottomGap }) => Math.abs(listBottomGap - 36) < 1)).toBe(true);
        await expect(grid).toHaveCSS("grid-auto-rows", "auto");
        await expectSectionContains(section, cards.last());
      });
    }
  }
}
for (const locale of ["ko", "en"] as const) {
  for (const slug of ["business-embedded", "business-si", "business-ax"] as const) {
    test(`1024px ${locale}/${slug} uses the shared mobile single-column layout`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1024, height: 1000 });
      await preparePage(page, `/${locale}/${slug}`);

      const section = page.locator("[data-business-projects-section]");
      const cards = section.locator("[data-business-project]");
      await expect(section).toBeVisible();
      await expect(cards).toHaveCount(3);

      const metrics = await cards.evaluateAll((items) =>
        items.map((item) => {
          const card = item.getBoundingClientRect();
          const image = item.querySelector(":scope > div")?.getBoundingClientRect();
          const list = item.querySelector("ul")?.getBoundingClientRect();
          return {
            top: card.top,
            bottom: card.bottom,
            imageHeight: image?.height ?? 0,
            listBottomGap: list ? card.bottom - list.bottom : -1,
            paddingBottom: Number.parseFloat(getComputedStyle(item).paddingBottom),
          };
        }),
      );

      expect(metrics[1].top).toBeGreaterThan(metrics[0].bottom);
      expect(metrics[2].top).toBeGreaterThan(metrics[1].bottom);
      expect(
        Math.max(...metrics.map(({ imageHeight }) => imageHeight)) -
          Math.min(...metrics.map(({ imageHeight }) => imageHeight)),
      ).toBeLessThanOrEqual(1);
      expect(metrics.every(({ paddingBottom }) => Math.abs(paddingBottom - 36) < 0.1)).toBe(true);
      expect(metrics.every(({ listBottomGap }) => Math.abs(listBottomGap - 36) < 1)).toBe(true);
      await expectSectionContains(section, cards.last());
    });
  }
}
test("business AX uses the Figma 108:580 project images and orientation", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/ko/business-ax");

  const images = page.locator("[data-business-project] > div img");
  await expectProjectImages(images, "business-ax");
  await expect(images.first()).toHaveCSS("transform", "matrix(-1, 0, 0, 1, 0, 0)");
  await page
    .locator("[data-business-projects-section]")
    .screenshot({ path: "tmp/visual-qa/business-ax-projects-108-580.png" });
});

test("business Embedded uses the Figma 108:936 project images", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/ko/business-embedded");

  const images = page.locator("[data-business-project] > div img");
  await expectProjectImages(images, "business-embedded");
  await page
    .locator("[data-business-projects-section]")
    .screenshot({ path: "tmp/visual-qa/business-embedded-projects-108-936.png" });
});

test("business SI uses the Figma 108:1361 project images", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await preparePage(page, "/ko/business-si");

  const images = page.locator("[data-business-project] > div img");
  await expectProjectImages(images, "business-si");
  const cards = page.locator("[data-business-project]");
  await expect(cards.nth(1).locator("h3")).toHaveText("ThinQ 홈 AIoT · webOS\n· 기업용 클라우드");
  await expect(cards.nth(1).locator("h3")).toHaveCSS("white-space", "pre-line");
  await expect(cards.nth(1).locator("h3")).toHaveCSS("word-break", "keep-all");
  await expect(cards.nth(0).locator(":scope > p")).toHaveCSS("word-break", "keep-all");
  await expect(cards.nth(1).locator(":scope > p")).toHaveCSS("word-break", "keep-all");
  await expect(cards.nth(0).locator(":scope > p")).toHaveText(
    "계열 금융 앱·모바일 서비스 구축과 고도화 —\n다년간 운영·확장",
  );
  await expect(cards.nth(1).locator(":scope > p")).toHaveText(
    "홈 AIoT 커넥티드 서비스·webOS 앱·기업용\n클라우드 설계·구축",
  );
  await page
    .locator("[data-business-projects-section]")
    .screenshot({ path: "tmp/visual-qa/business-si-projects-108-1361.png" });

  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(cards.nth(1).locator("h3")).toHaveCSS("white-space", "normal");
  await expect(cards.nth(1)).not.toHaveCSS("overflow-x", "scroll");
});

for (const locale of ["ko", "en"] as const) {
  test(`${locale}/business-ax keeps business AX desktop typography sizes`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await preparePage(page, `/${locale}/business-ax`);

    const section = page.locator("#ax-applications-title").locator("xpath=ancestor::section[1]");
    const descriptions = section.locator("article p");
    await expect(descriptions.first()).toBeVisible();
    const fontSizes = await descriptions.evaluateAll((items) =>
      items.map((item) => getComputedStyle(item).fontSize),
    );
    expect(fontSizes.every((fontSize) => fontSize === "18px")).toBe(true);
    await expect(section.locator("header > p").last()).toHaveCSS("font-size", "20px");

    const steps = page.locator("article[data-business-step]");
    const stepDescriptionSizes = await steps
      .locator("p")
      .evaluateAll((items) => items.map((item) => getComputedStyle(item).fontSize));
    const stepDetailSizes = await steps
      .locator("dl > div")
      .evaluateAll((items) => items.map((item) => getComputedStyle(item).fontSize));
    expect(stepDescriptionSizes.every((fontSize) => fontSize === "18px")).toBe(true);
    expect(stepDetailSizes.every((fontSize) => fontSize === "18px")).toBe(true);
  });
}
for (const locale of ["ko", "en"] as const) {
  for (const slug of ["business-embedded", "business-si"] as const) {
    test(`${locale}/${slug} keeps 50px card bottoms and section boundaries`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 1000 });
      await preparePage(page, `/${locale}/${slug}`);
      const cards = page.locator("article[data-business-step]");
      await expect(cards.first()).toBeVisible();
      const paddings = await cards.evaluateAll((items) =>
        items.map((item) => Number.parseFloat(getComputedStyle(item).paddingBottom)),
      );
      expect(paddings.every((padding) => Math.abs(padding - 50) < 0.1)).toBe(true);
      const lastCard = cards.last();
      const section = cards.first().locator("xpath=ancestor::section[1]");
      await expectSectionContains(section, lastCard);
      await section.screenshot({ path: `tmp/visual-qa/${locale}-${slug}-what-we-do.png` });
    });
  }
}
