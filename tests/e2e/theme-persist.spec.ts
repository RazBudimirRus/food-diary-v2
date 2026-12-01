import { expect, test } from "@playwright/test";

// The no-flash theme init must run under the production CSP (script-src 'self').
test("saved dark theme is applied on page load", async ({ page }) => {
  const cspErrors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" && m.text().includes("Content Security Policy")) cspErrors.push(m.text());
  });
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("food-diary-theme", "dark"));
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  expect(cspErrors).toEqual([]);
});
