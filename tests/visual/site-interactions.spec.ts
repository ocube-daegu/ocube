import { expect, test } from "@playwright/test";

test("subpage header keeps a dark backdrop while the hero expands", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ko/about", { waitUntil: "domcontentloaded" });

  const header = page.locator("header").first();
  const backdrop = page.locator("[data-header-intro-backdrop]");
  const styles = await backdrop.evaluate((element) => {
    const computed = getComputedStyle(element);

    return {
      animationDuration: computed.animationDuration,
      animationName: computed.animationName,
      background: computed.backgroundColor,
    };
  });

  await expect(header).toHaveCSS("color", "rgb(255, 255, 255)");
  expect(styles.animationDuration).toBe("0.36s");
  expect(styles.animationName).toContain("header-intro-backdrop");
  expect(styles.background).not.toBe("rgba(0, 0, 0, 0)");
});

test("stacked partner heroes keep the reference text hierarchy without horizontal overflow", async ({
  page,
}) => {
  test.setTimeout(90_000);

  const heroes = [
    { route: "license-protopie", headingId: "protopie-hero-title" },
    { route: "license-qt", headingId: "qt-hero-title" },
    { route: "license-telit", headingId: "telit-hero-title" },
    { route: "license-toradex", headingId: "toradex-hero-title" },
    { route: "license-tuxera", headingId: "tuxera-hero-title" },
    { route: "license-visualon", headingId: "visualon-hero-title" },
  ] as const;

  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });

    for (const locale of ["ko", "en"] as const) {
      for (const hero of heroes) {
        await page.goto(`/${locale}/${hero.route}`, { waitUntil: "domcontentloaded" });

        const content = page.locator(`#${hero.headingId}`).locator("..");
        const layout = await content.evaluate((element) => {
          const children = Array.from(element.children);
          const rects = children.map((child) => child.getBoundingClientRect());

          return {
            tags: children.map((child) => child.tagName),
            tops: rects.map((rect) => rect.top),
            centers: rects.map((rect) => rect.left + rect.width / 2),
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          };
        });

        expect(layout.tags).toEqual(["P", "H2", "STRONG", "SPAN", "SMALL"]);
        expect(layout.tops).toEqual([...layout.tops].sort((a, b) => a - b));
        expect(Math.max(...layout.centers) - Math.min(...layout.centers)).toBeLessThanOrEqual(1);
        expect(layout.overflow).toBeLessThanOrEqual(1);
      }
    }
  }
});

test("mobile navigation exposes its state and closes without leaving the menu visible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ko/index", { waitUntil: "domcontentloaded" });

  const trigger = page.getByRole("button", { name: "메뉴 열기" });
  const navigation = page.getByRole("navigation", { name: "모바일 메뉴" });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(navigation).not.toBeVisible();

  await trigger.click();
  await expect(page.getByRole("button", { name: "메뉴 닫기" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(navigation).toBeVisible();

  await page.getByRole("button", { name: "메뉴 닫기" }).click();
  await expect(navigation).not.toBeVisible();
});

test("mobile home animates the OPEN + CUBE identity as it enters the viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ko/index", { waitUntil: "networkidle" });

  const section = page.locator("[data-typo-section]");
  const open = page.locator("[data-typo-open]");
  const cube = page.locator("[data-typo-cube]");
  const sectionTop = await section.evaluate((element) => (element as HTMLElement).offsetTop);

  const before = await Promise.all([
    open.evaluate((element) => ({
      opacity: Number(getComputedStyle(element).opacity),
      transform: getComputedStyle(element).transform,
    })),
    cube.evaluate((element) => ({
      opacity: Number(getComputedStyle(element).opacity),
      transform: getComputedStyle(element).transform,
    })),
  ]);

  expect(before[0].opacity).toBeLessThan(0.05);
  expect(before[1].opacity).toBeLessThan(0.05);

  await page.evaluate((top) => window.scrollTo(0, top), sectionTop - 120);

  const after = await Promise.all([
    open.evaluate((element) => ({
      opacity: Number(getComputedStyle(element).opacity),
      transform: getComputedStyle(element).transform,
    })),
    cube.evaluate((element) => ({
      opacity: Number(getComputedStyle(element).opacity),
      transform: getComputedStyle(element).transform,
    })),
  ]);

  expect(after[0].opacity).toBeGreaterThan(0.98);
  expect(after[1].opacity).toBeGreaterThan(0.98);
  expect(after[0].transform).not.toBe(before[0].transform);
  expect(after[1].transform).not.toBe(before[1].transform);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
test("responsive home case cards auto-scroll and remain manually swipeable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/ko/index", { waitUntil: "networkidle" });

  const marquee = page.locator("[data-cases-marquee]");
  await marquee.scrollIntoViewIfNeeded();
  const dimensions = await marquee.evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);

  const automaticStart = await marquee.evaluate((element) => element.scrollLeft);
  await page.waitForTimeout(700);
  const automaticEnd = await marquee.evaluate((element) => element.scrollLeft);
  expect(automaticEnd).toBeGreaterThan(automaticStart + 2);

  await marquee.dispatchEvent("pointerdown");
  const manualPosition = await marquee.evaluate((element) => {
    element.scrollLeft += 120;
    return element.scrollLeft;
  });
  await page.waitForTimeout(300);
  const pausedPosition = await marquee.evaluate((element) => element.scrollLeft);
  expect(Math.abs(pausedPosition - manualPosition)).toBeLessThan(2);

  await marquee.dispatchEvent("pointerup");
  await page.waitForTimeout(1_700);
  const resumedPosition = await marquee.evaluate((element) => element.scrollLeft);
  expect(resumedPosition).toBeGreaterThan(pausedPosition + 2);
});
test("mobile home partner description keeps the requested two-line break", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/ko/index", { waitUntil: "networkidle" });

  const description = page.locator("[data-partner-copy] > p:last-child");
  const lineCounts = await description.evaluate((element) => {
    const text = element.firstChild;
    if (!text) return [];
    const breakIndex = text.textContent?.indexOf("\n") ?? -1;
    if (breakIndex < 0) return [];

    return [
      [0, breakIndex],
      [breakIndex + 1, text.textContent?.length ?? 0],
    ].map(([start, end]) => {
      const range = document.createRange();
      range.setStart(text, start);
      range.setEnd(text, end);
      return Array.from(range.getClientRects()).filter((rect) => rect.width > 0).length;
    });
  });

  expect(lineCounts).toEqual([1, 1]);
});
test("CubeOn module preview traps the page scroll and returns focus after Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/ko/solution-cubeon", { waitUntil: "domcontentloaded" });

  const trigger = page.getByRole("button", { name: /화면 보기/ }).first();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("button", { name: "화면 미리보기 닫기" })).toBeFocused();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

test("English mobile navigation keeps scrolled headings behind an opaque header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/index", { waitUntil: "networkidle" });

  await page.getByRole("button", { name: /open menu/i }).click();
  const navigation = page.locator("#mobile-navigation");
  const group = page.getByRole("button", { name: "Global Partners" });

  await expect(navigation).toBeVisible();
  await group.click();
  await navigation.evaluate((element) => {
    const expandedGroup = element.querySelector<HTMLElement>("button[aria-expanded='true']");
    if (expandedGroup) element.scrollTop = expandedGroup.offsetTop - 12;
  });

  const layout = await page.evaluate(() => {
    const header = document.querySelector("header")!;
    const navigationElement = document.querySelector<HTMLElement>("#mobile-navigation")!;
    const expandedGroup = navigationElement.querySelector<HTMLElement>(
      "button[aria-expanded='true']",
    )!;
    const headerRect = header.getBoundingClientRect();
    const groupRect = expandedGroup.getBoundingClientRect();

    return {
      headerBottom: headerRect.bottom,
      groupTop: groupRect.top,
      headerBackground: getComputedStyle(header).backgroundColor,
      headerZIndex: Number(getComputedStyle(header).zIndex),
      navigationZIndex: Number(getComputedStyle(navigationElement).zIndex),
    };
  });

  expect(layout.groupTop).toBeLessThan(layout.headerBottom);
  expect(layout.headerBackground).not.toBe("rgba(0, 0, 0, 0)");
  expect(layout.headerZIndex).toBeGreaterThan(layout.navigationZIndex);
});

test("main case panel expands once when its opening enters the viewport", async ({ page }) => {
  const viewport = { width: 1848, height: 758 };
  await page.setViewportSize(viewport);

  for (const locale of ["ko", "en"] as const) {
    await page.goto(`/${locale}/index`, { waitUntil: "networkidle" });
    const section = page.locator("[data-cases-section]");
    const panel = section.locator("[data-cases-panel]");
    const sectionTop = await section.evaluate((element) => (element as HTMLElement).offsetTop);
    const initialWidth = await panel.evaluate((element) => element.getBoundingClientRect().width);

    expect(initialWidth).toBeLessThan(viewport.width * 0.8);
    await expect(section).not.toHaveAttribute("data-expanded", "");

    await page.evaluate(
      (scrollTop) => window.scrollTo(0, scrollTop),
      sectionTop - viewport.height * 0.9 + 1,
    );
    await expect(section).toHaveAttribute("data-expanded", "");
    await page.waitForTimeout(1_000);

    const expanded = await section.evaluate((element) => {
      const panelElement = element.querySelector<HTMLElement>("[data-cases-panel]")!;
      const head = panelElement.querySelector<HTMLElement>("h2")!.parentElement!;
      const marquee =
        panelElement.querySelector<HTMLElement>("a:has(ul)")!.parentElement!.parentElement!
          .parentElement!;
      const style = getComputedStyle(panelElement);
      return {
        width: panelElement.getBoundingClientRect().width,
        height: style.height,
        radius: style.borderRadius,
        headOpacity: getComputedStyle(head).opacity,
        marqueeOpacity: getComputedStyle(marquee).opacity,
        pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });

    expect(Math.abs(expanded.width - viewport.width)).toBeLessThanOrEqual(1);
    expect(expanded.radius).toBe("0px");
    expect(expanded.headOpacity).toBe("1");
    expect(expanded.marqueeOpacity).toBe("1");
    expect(expanded.pageOverflow).toBeLessThanOrEqual(1);

    await page.evaluate(() => window.scrollBy(0, 180));
    await page.waitForTimeout(100);
    const afterScroll = await section.evaluate((element) => {
      const panelElement = element.querySelector<HTMLElement>("[data-cases-panel]")!;
      const head = panelElement.querySelector<HTMLElement>("h2")!.parentElement!;
      const marquee =
        panelElement.querySelector<HTMLElement>("a:has(ul)")!.parentElement!.parentElement!
          .parentElement!;
      const style = getComputedStyle(panelElement);
      return {
        width: panelElement.getBoundingClientRect().width,
        height: style.height,
        radius: style.borderRadius,
        headOpacity: getComputedStyle(head).opacity,
        marqueeOpacity: getComputedStyle(marquee).opacity,
      };
    });

    expect(afterScroll).toEqual({
      width: expanded.width,
      height: expanded.height,
      radius: expanded.radius,
      headOpacity: expanded.headOpacity,
      marqueeOpacity: expanded.marqueeOpacity,
    });
  }
});

test("footer renders office addresses on both desktop and mobile viewports", async ({ page }) => {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/ko/index", { waitUntil: "domcontentloaded" });

    const offices = page.locator("footer dl");
    await expect(offices).toBeVisible();

    const pairs = await offices.locator("div").evaluateAll((items) =>
      items.map((div) => {
        const dt = div.querySelector("dt");
        const dd = div.querySelector("dd");
        return {
          code: dt?.textContent?.trim(),
          address: dd?.textContent?.trim(),
          codeVisible: dt ? getComputedStyle(dt).display !== "none" : false,
          addressVisible: dd ? getComputedStyle(dd).display !== "none" : false,
        };
      }),
    );

    expect(pairs).toEqual([
      {
        code: "SEOUL",
        address: "서울특별시 강서구 강서로 56가길 141, 케이엠빌딩 3층",
        codeVisible: true,
        addressVisible: true,
      },
      {
        code: "ANYANG",
        address: "경기도 안양시 동안구 LS로 142, 금정역SKV1 CENTER 722·723·710호",
        codeVisible: true,
        addressVisible: true,
      },
      {
        code: "DAEGU",
        address: "대구광역시 수성구 알파시티1로 31길 18",
        codeVisible: true,
        addressVisible: true,
      },
    ]);

    const pageOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(pageOverflow).toBeLessThanOrEqual(1);
  }
});
