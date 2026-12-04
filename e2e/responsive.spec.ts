import { expect, test } from "@playwright/test";

const PAGES = ["/", "/privacy", "/terms", "/sign-in", "/dashboard", "/reports", "/reports/site_harlow", "/clients", "/clients/cli_harlow", "/clients/new", "/alerts", "/pipeline", "/outbox", "/settings"];

test.describe("responsive layout", () => {
  // Ten server-rendered pages per width.
  test.describe.configure({ timeout: 120_000 });
  for (const width of [360, 390, 768, 1024]) {
    test(`no horizontal page scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of PAGES) {
        await page.goto(path);
        const { scroll, client } = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          client: document.documentElement.clientWidth,
        }));
        expect(scroll, `${path} overflows at ${width}px`).toBeLessThanOrEqual(client);
      }
    });
  }
});

test.describe("theme", () => {
  test.use({ colorScheme: "dark" });

  test("the product renders in its single light Paper theme, even when the system is dark", async ({ page }) => {
    await page.goto("/dashboard");
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe("rgb(246, 242, 234)");
  });
});

test.describe("above the fold", () => {
  const screens: Array<[string, number, number]> = [
    ["small phone", 360, 740],
    ["phone", 390, 844],
    ["tablet", 768, 1024],
    ["tablet landscape", 1024, 768],
    ["HD laptop", 1280, 720],
    ["1366 laptop", 1366, 768],
    ["desktop", 1920, 1080],
  ];

  for (const [name, width, height] of screens) {
    test(`the one primary action is visible without scrolling on a ${name} (${width}×${height})`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const cta = page.getByRole("main").getByRole("link", { name: "Open the live demo" }).first();
      const box = await cta.boundingBox();
      expect(box, "primary action").not.toBeNull();
      expect(box!.y + box!.height, "the primary action is below the fold").toBeLessThanOrEqual(height);
      // No competing action above the fold: the sample report link lives further down the page.
      const sample = await page.getByRole("link", { name: "Read a sample report" }).boundingBox();
      expect(sample!.y, "a second action competes above the fold").toBeGreaterThan(height);
    });
  }

  test("the Approve button is reachable on a 1280×720 screen", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop layout only");
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/reports/site_harlow");
    const approve = page.getByRole("button", { name: "Approve report" });
    await approve.scrollIntoViewIfNeeded();
    await expect(approve).toBeInViewport();
    await approve.click();
    await expect(page.getByText(/Report approved/)).toBeVisible();
  });
});
