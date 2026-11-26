import { test, expect } from "@playwright/test";
import { createTestInbox, getVerificationCode } from "../utils/emailHelper";

test("MAIL_03 - Retrieve and extract OTP", async () => {
  // Create a temporary inbox
  const inbox = await createTestInbox();

  // Generate a sample six-digit code
  const testOTP = "483921";

  // Send a test email to our inbox
  // This simulates receiving a verification email
  const mailslurp = new (await import("mailslurp-client")).MailSlurp({
    apiKey: process.env.MAILSLURP_API_KEY!,
  });

  await mailslurp.sendEmail(inbox.inboxId, {
    to: [inbox.emailAddress],
    subject: "Test Verification Code",
    body: `Your verification code is ${testOTP}`,
  });

  // Retrieve the OTP
  const receivedOTP = await getVerificationCode(inbox.inboxId);

  console.log("Expected OTP:", testOTP);
  console.log("Received OTP:", receivedOTP);

  expect(receivedOTP).toBe(testOTP);
});
