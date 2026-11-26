import { test } from "@playwright/test";

test("Inspect signup page elements", async ({ page }) => {
  await page.goto("https://authorized-partner.vercel.app/register");

  await page.pause();
});
