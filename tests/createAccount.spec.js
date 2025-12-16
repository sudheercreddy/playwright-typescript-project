import { test, expect } from '@playwright/test';

test('Create AMC Insider Account', async ({ page }) => {

  // 1️⃣ Navigate to Create Account Page
  await page.goto('https://www.test03-amctheatres.com/sign-up/insider', { waitUntil: 'domcontentloaded' });

  // 2️⃣ Email
  await page.locator('#email').fill('qaqaqtestusera178910@example.com');

  // 3️⃣ Password
  await page.locator('input[name="password"]').fill('Password123!');

  // 4️⃣ First & Last Name
  await page.locator('#first-name').fill('John');
  await page.locator('#last-name').fill('Doe');

  // 5️⃣ Birthday
  await page.locator('#date-month').selectOption('04'); // April
  await page.locator('#date-day').selectOption('15');   // 15
  await page.locator('#date-year').selectOption('1990');// 1990

  // 6️⃣ Favorite Theatre (main page)
  await page.locator('input[name="favoriteTheatre"]').fill('QA-Lab-0905');
  await page.keyboard.press('Enter');

  // ⭐ WAIT for the real theatre text to appear (modal fully loaded)
  await page.waitForSelector('label:has-text("QA Lab Theatre 0905")', { timeout: 15000 });

  // ⭐ Click that theatre option
  await page.locator('label:has-text("QA Lab Theatre 0905")').click({ force: true });

// ⭐ Wait for modal Continue button → then click
await page.locator('[data-modal-body="true"] button:has-text("Continue")')
          .click({ force: true });




  // 🔟 Agree to AMC Terms & Conditions
  await page.locator('input[name="termsAndConditions.0"]').check();

  // 1️⃣1️⃣ Final Continue button (submit)
await page.locator('form button[type="submit"]:has-text("Continue")').click();



  await page.waitForTimeout(5000); // to visually confirm success

});
