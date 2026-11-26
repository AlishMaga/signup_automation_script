# Automated Signup Testing – Vrit Technologies

## Project Overview

This project automates the complete signup process of the Authorized Partner application using Playwright with TypeScript.

The automation covers:

- User registration with unique email and phone number.
- Email OTP verification using MailSlurp.
- Agency details submission.
- Professional experience details.
- Business details and preferences.
- Document uploads.
- Successful redirection to the Admin Profile page.

## Technologies Used

- **Language:** TypeScript
- **Automation Framework:** Playwright
- **Runtime:** Node.js
- **Email Testing:** MailSlurp
- **Test Reporting:** Playwright HTML Reporter
- **Browser:** Chromium

## Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git

## Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd signup_automation_script
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Install Playwright browsers:

   ```bash
   npx playwright install
   ```

## Environment Configuration

This project uses MailSlurp to receive verification emails and retrieve OTP codes automatically.

1. Create a `.env` file in the project root.
2. Add your MailSlurp API key:

   ```env
   MAILSLURP_API_KEY=your_api_key_here
   ```

**Important:** Never upload your `.env` file or API key to GitHub.

## Running the Tests

Run the signup automation in Chromium:

```bash
npx playwright test tests/signup.spec.ts --project=chromium
```

Run the test with the browser visible:

```bash
npx playwright test tests/signup.spec.ts --project=chromium --headed
```

View the HTML test report:

```bash
npx playwright show-report
```

## Environment and Versions

| Tool / Package   | Version                                     |
| ---------------- | ------------------------------------------- |
| Node.js          | 22.14.0                                     |
| npm              | 10.9.2                                      |
| Playwright       | 1.65.1                                      |
| TypeScript       | 5.8.3                                       |
| dotenv           | 18.0.10                                     |
| mailslurp-client | 17.6.0                                      |
| Browser          | Chromium                                    |

## Test Data

The automation uses dynamically generated test data to avoid duplicate registration errors.

- **First Name:** Test
- **Last Name:** User
- **Email:** Dynamically generated using MailSlurp.
- **Phone Number:** Dynamically generated for each test run.
- **Agency Name:** Test Education Consultancy
- **Role:** Founder
- **Region:** Nepal
- **Years of Experience:** 3 years
- **Students Recruited Annually:** 50
- **Focus Area:** Undergraduate admissions to Australia
- **Success Metrics:** 90
- **Service:** Admission Applications
- **Preferred Country:** Nepal
- **Institution Type:** Universities
- **Documents:** Sample PDF documents from the `test-data` folder

The test creates a fresh MailSlurp inbox for each run and uses it to retrieve the email verification code automatically.
