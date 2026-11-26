import { MailSlurp } from "mailslurp-client";
import "dotenv/config";

const apiKey = process.env.MAILSLURP_API_KEY;

if (!apiKey) {
  throw new Error("MAILSLURP_API_KEY is missing from .env");
}

const mailslurp = new MailSlurp({ apiKey });

export async function createTestInbox() {
  const inbox = await mailslurp.createInbox();

  console.log("Test inbox created:", inbox.emailAddress);

  return {
    inboxId: inbox.id,
    emailAddress: inbox.emailAddress,
  };
}

export async function getVerificationCode(inboxId: string): Promise<string> {
  console.log("Waiting for verification email...");

  const email = await mailslurp.waitForLatestEmail(inboxId, 60000, true);

  const emailBody = email.body ?? "";

  // Find the six-digit code inside the OTP paragraph
  const match = emailBody.match(/<p[^>]*>\s*(\d{6})\s*<\/p>/i);

  if (!match) {
    throw new Error("OTP not found in verification email!");
  }

  const otp = match[1];

  console.log("Verification email received!");
  console.log("OTP extracted successfully!");

  return otp;
}
