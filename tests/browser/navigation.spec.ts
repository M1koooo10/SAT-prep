import { test, expect } from "@playwright/test";
import { pages } from "../../lib/navigation";
test("every workspace destination renders and exposes desktop navigation", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [slug, names] of Object.entries(pages)) {
    await page.goto("/studio/" + slug);
    await expect(
      page.getByRole("heading", { name: names[0], exact: true }).first(),
    ).toBeVisible();
    await expect(page.locator(".skeleton")).toHaveCount(0);
    await expect(page.locator("aside nav a")).toHaveCount(14);
    expect(errors).toEqual([]);
  }
});
test("mobile navigation opens a lesson library", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/studio/dashboard");
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page.getByRole("link", { name: "SAT Math", exact: true }).click();
  await expect(page.getByRole("heading", { name: "SAT Math" })).toBeVisible();
});
