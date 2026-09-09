import { expect, test } from "@playwright/test";

const locales = ["ko", "en"] as const;
const routeSlugs = [
  "index",
  "business-ax",
  "business-embedded",
  "business-si",
  "solution-cubeon",
  "solution-dataq",
  "solution-factoryq",
  "solution-agentq",
  "solution-qdrive",
  "solution-evcp",
  "solution-traffic",
  "license-qt",
  "license-telit",
  "license-toradex",
  "license-visualon",
  "license-tuxera",
  "license-protopie",
  "about",
  "company",
  "location",
  "references",
  "contact",
  "privacy",
] as const;

for (const locale of locales) {
  test.describe(`${locale} route smoke tests`, () => {
    for (const slug of routeSlugs) {
      test(`/${locale}/${slug} renders without runtime errors`, async ({ page }) => {
        const runtimeErrors: string[] = [];
        page.on("pageerror", (error) => runtimeErrors.push(error.message));
        page.on("console", (message) => {
          if (message.type() === "error") runtimeErrors.push(message.text());
        });

        const response = await page.goto(`/${locale}/${slug}`, { waitUntil: "domcontentloaded" });

        expect(response?.ok()).toBe(true);
        await expect(page.locator("main")).toBeVisible();
        await expect(page.locator("h1").first()).toBeVisible();
        await expect(page).toHaveTitle(/\S+/);
        expect(runtimeErrors).toEqual([]);
      });
    }
  });
}
