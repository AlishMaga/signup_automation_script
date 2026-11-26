import { test, expect } from "@playwright/test";
import { MailSlurp } from "mailslurp-client";
import "dotenv/config";

test("MAIL_01 - Create a test inbox", async () => {
  const apiKey = process.env.MAILSLURP_API_KEY;

  expect(apiKey, "MailSlurp API key is missing").toBeTruthy();

  const mailslurp = new MailSlurp({ apiKey: apiKey! });

  const inbox = await mailslurp.createInbox();

  console.log("MailSlurp connection successful!");
  console.log("Email address:", inbox.emailAddress);
  console.log("Inbox ID:", inbox.id);

  expect(inbox.emailAddress).toBeTruthy();
  expect(inbox.id).toBeTruthy();
});
