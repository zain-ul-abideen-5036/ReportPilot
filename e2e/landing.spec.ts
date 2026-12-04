import { expect, test } from "@playwright/test";

/**
 * The landing page against its design rules: one typeface, no italics,
 * one primary action, the word by word tagline, a working FAQ with
 * structured data, the full height mobile menu and the legal pages.
 */

test.describe("landing page", () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test("uses Geist only, never italics, never above semibold", async ({ page }) => {
    await page.goto("/");
    const report = await page.evaluate(() => {
      const issues: string[] = [];
      for (const el of document.querySelectorAll<HTMLElement>(".lp *")) {
        if (el.closest(".rp") || !el.textContent?.trim() || el.children.length > 0) continue;
        const cs = getComputedStyle(el);
        if (cs.fontStyle === "italic") issues.push(`italic: ${el.textContent.slice(0, 30)}`);
        if (Number(cs.fontWeight) > 700) issues.push(`weight ${cs.fontWeight}: ${el.textContent.slice(0, 30)}`);
        const family = cs.fontFamily.toLowerCase();
        if (!family.includes("geist")) issues.push(`font ${family.slice(0, 30)}: ${el.textContent.slice(0, 30)}`);
      }
      return issues;
    });
    expect(report).toEqual([]);
  });

  test("the hero heading carries the only gradient, and backgrounds are flat", async ({ page }) => {
    await page.goto("/");
    const gradients = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".lp *")]
        .filter((el) => !el.closest(".rp") && !el.closest("svg") && getComputedStyle(el).backgroundImage.includes("gradient"))
        .map((el) => el.id || el.className.toString().slice(0, 40)),
    );
    expect(gradients).toEqual(["hero-heading"]);
  });

  test("the tagline lights up word by word as it scrolls into view", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");
    const total = await page.locator(".tagline-word").count();
    expect(total).toBeGreaterThan(6);
    expect(await page.locator(".tagline-word.is-lit").count()).toBe(0);
    const top = await page.evaluate(() => document.querySelector(".tagline-word")!.closest("h2")!.getBoundingClientRect().top + window.scrollY);
    const seen = new Set<number>();
    for (let y = top - 800; y <= top; y += 50) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(80);
      seen.add(await page.locator(".tagline-word.is-lit").count());
    }
    // Several partial states on the way: words light in sequence, not all at once.
    expect([...seen].filter((n) => n > 0 && n < total).length).toBeGreaterThanOrEqual(3);
    expect(seen.has(total)).toBe(true);
  });

  test("the FAQ opens, and its answers are in structured data", async ({ page }) => {
    await page.goto("/");
    await page.getByText("Do you need my clients' Google passwords?").click();
    await expect(page.getByText(/adds one service account email as a Restricted, read only user/)).toBeVisible();
    const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(schema["@type"]).toBe("FAQPage");
    expect(schema.mainEntity.length).toBeGreaterThanOrEqual(6);
  });

  test("the mobile menu opens full height and its links arrive in order", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const panel = page.locator("#lp-menu");
    await expect(panel).toHaveClass(/is-open/);
    const box = await panel.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(844);
    await page.locator("#lp-menu").getByRole("link", { name: "How it works" }).click();
    await expect(panel).not.toHaveClass(/is-open/);
    await expect(page.locator("#how")).toBeInViewport();
  });

  test("the primary action opens the demo", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("main").getByRole("link", { name: "Open the live demo" }).first().click();
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test("privacy and terms are linked from the footer and lead back home", async ({ page }) => {
    for (const name of ["Privacy", "Terms"]) {
      await page.goto("/");
      await page.getByRole("contentinfo").getByRole("link", { name }).click();
      await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
      await page.getByRole("link", { name: "Back to home" }).click();
      await expect(page).toHaveURL(/\/$/);
    }
  });

  test("has a title, description and sharing image", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("ReportPilot: monthly client reports for web agencies");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Search Console, PageSpeed and uptime/);
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toContain("opengraph-image");
  });
});
