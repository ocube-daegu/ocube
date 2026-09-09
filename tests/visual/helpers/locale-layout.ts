import { expect, type Locator, type Page } from "@playwright/test";

export const viewports = [
  { name: "1440", width: 1440, height: 1000 },
  { name: "1024", width: 1024, height: 900 },
  { name: "768", width: 768, height: 900 },
  { name: "390", width: 390, height: 844 },
] as const;

export const routes = [
  "/ko/index",
  "/en/index",
  "/ko/business-embedded",
  "/en/business-embedded",
  "/ko/business-si",
  "/en/business-si",
  "/ko/business-ax",
  "/en/business-ax",
  "/ko/solution-cubeon",
  "/en/solution-cubeon",
  "/ko/solution-dataq",
  "/en/solution-dataq",
  "/ko/solution-factoryq",
  "/en/solution-factoryq",
  "/ko/solution-agentq",
  "/en/solution-agentq",
  "/ko/solution-qdrive",
  "/en/solution-qdrive",
  "/ko/solution-evcp",
  "/en/solution-evcp",
  "/ko/solution-traffic",
  "/en/solution-traffic",
  "/ko/license-toradex",
  "/en/license-toradex",
  "/ko/license-visualon",
  "/en/license-visualon",
  "/ko/license-tuxera",
  "/en/license-tuxera",
  "/ko/license-protopie",
  "/en/license-protopie",
  "/ko/about",
  "/en/about",
] as const;

export async function preparePage(page: Page, route: string) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({
    content: "*, *::before, *::after { animation: none !important; transition: none !important; }",
  });
}

export async function expectSectionContains(section: Locator, item: Locator) {
  const [sectionBox, itemBox] = await Promise.all([section.boundingBox(), item.boundingBox()]);
  expect(sectionBox).not.toBeNull();
  expect(itemBox).not.toBeNull();
  expect(itemBox!.y + itemBox!.height).toBeLessThanOrEqual(sectionBox!.y + sectionBox!.height + 1);
}
