import { test, expect } from "@playwright/test";
import { createTestInbox, getVerificationCode } from "../utils/emailHelper";

test("SIGNUP_01 - Register and verify email", async ({ page }) => {
  test.setTimeout(120_000);

  const inbox = await createTestInbox();

  await page.goto("https://authorized-partner.vercel.app/register");

  // Page 1
  await page.locator("#remember").check();
  await page.getByRole("button", { name: "Continue" }).click();

  const uniquePhone = `98${Date.now().toString().slice(-8)}`;

  // Page 2
  await page.getByPlaceholder("Enter Your First Name").fill("Test");
  await page.getByPlaceholder("Enter Your Last Name").fill("User");
  await page.locator("#_r_2_-form-item").fill(inbox.emailAddress);
  await page.locator("#_r_4_-form-item").fill(uniquePhone);
  await page.locator('input[name="password"]').fill("Test@123456");
  await page.locator('input[name="confirmPassword"]').fill("Test@123456");

  await page.getByRole("button", { name: "Next" }).click();

  // Page 3
  const otpInput = page.locator('[data-input-otp="true"]');
  await expect(otpInput).toBeVisible();

  // Retrieve and Fill OTP
  const otp = await getVerificationCode(inbox.inboxId);
  await otpInput.fill(otp);

  await page.getByRole("button", { name: "Verify Code" }).click();

  // Confirm next page
  await expect(page.getByPlaceholder("Enter Agency Name")).toBeVisible();

  // Page 4
  await page
    .getByPlaceholder("Enter Agency Name")
    .fill("Test Education Consultancy");

  await page.getByPlaceholder("Enter Your Role in Agency").fill("Founder");

  await page
    .getByPlaceholder("Enter Your Agency Email Address")
    .fill(inbox.emailAddress);

  await page
    .getByPlaceholder("Enter Your Agency Website")
    .fill("www.testconsultancy.com");

  await page
    .getByPlaceholder("Enter Your Agency Address")
    .fill("Kathmandu, Nepal");

  await page.getByRole("combobox").click();
  await page.getByText("Nepal", { exact: true }).click();
  await page.getByRole("button", { name: "Next" }).click();

  // Confirm next page
  await expect(
    page.getByText("Number of Students Recruited Annually"),
  ).toBeVisible();

  // Page 5
  await page.getByRole("combobox").click();
  await page.getByRole("option", { name: "3 years" }).click();

  await page.locator('input[name="success_metrics"]').fill("90");

  await page
    .locator('input[name="focus_area"]')
    .fill("Undergraduate admissions to Australia");

  await page
    .locator('input[name="number_of_students_recruited_annually"]')
    .fill("50");

  await page
    .getByRole("checkbox", {
      name: "Admission Applications",
    })
    .check();

  await page.getByRole("button", { name: "Next" }).click();

  // Confirm next page
  await expect(
    page.getByText("Provide Business Details and Set Preferences"),
  ).toBeVisible();

  // Page 6
  await page
    .locator('input[name="business_registration_number"]')
    .fill("1234567890");

  await page.getByRole("combobox").click();
  await page.getByText("Nepal", { exact: true }).click();

  await page
    .getByRole("checkbox", {
      name: "Universities",
    })
    .check();

  await page
    .locator('input[name="certification_details"]')
    .fill("ICEF Certified Education Agent");

  const fileInputs = page.locator('input[type="file"]');
  await expect(fileInputs).toHaveCount(2);
  await fileInputs.nth(0).setInputFiles("test-data/Certificate.pdf");
  await fileInputs.nth(1).setInputFiles("test-data/Certificate.pdf");

  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page).toHaveURL(
    "https://authorized-partner.vercel.app/admin/profile",
    { timeout: 15000 },
  );

  // Registration complete check 
  await expect(page).toHaveURL(/\/admin\/profile$/);
});
