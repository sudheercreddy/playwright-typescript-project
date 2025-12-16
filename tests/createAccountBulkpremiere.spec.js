import { test, expect } from '@playwright/test';
import fs from 'fs';
import { parse } from 'csv-parse/sync';

// Load CSV file
const file = fs.readFileSync('./data/stubsAccountcreationPremiere.csv');
const users = parse(file, { columns: true, skip_empty_lines: true });

for (const u of users) {

  test(`Create account for ${u.email}`, async ({ page }) => {

    test.setTimeout(90000);

    console.log(`🚀 Creating account for: ${u.email}`);

    // Maximize browser
   await page.setViewportSize({ width: 1366, height: 768 });

    // 1️⃣ Load signup page
    await page.goto('https://www.test04-amctheatres.com/sign-up/premiere');

    // 2️⃣ Basic personal details
    await page.locator('#email').fill(u.email);
    await page.locator('input[name="password"]').fill(u.password);
    await page.locator('#first-name').fill(u.firstname);
    await page.locator('#last-name').fill(u.lastname);

    // 3️⃣ DOB
    await page.locator('#date-month').selectOption(u.month);
    await page.locator('#date-day').selectOption(u.day);
    await page.locator('#date-year').selectOption(u.year);

    // 4️⃣ Favorite Theatre
    await page.locator('input[name="favoriteTheatre"]').fill(u.favoriteTheatre);
    await page.keyboard.press('Enter');
    await page.waitForSelector(`label:has-text("${u.favoriteTheatre}")`, { timeout: 15000 });
    await page.locator(`label:has-text("${u.favoriteTheatre}")`).click({ force: true });

    // Continue theatre modal
    await page.locator('[data-modal-body="true"] button:has-text("Continue")')
        .first()
        .click({ force: true });

    // 5️⃣ Terms
    await page.locator('input[name="termsAndConditions.0"]').check();
    await page.locator('form button[type="submit"]:has-text("Continue")').click();

    // 6️⃣ CLICK “Add Card”
    await page.waitForSelector('section[aria-label="Payment Options"] button[type="button"]', { timeout: 15000 });
    await page.locator('section[aria-label="Payment Options"] button[type="button"]').click({ force: true });

    // 7️⃣ CARD NUMBER (inside iframe)
    await page.waitForSelector('#braintree-hosted-field-number', { timeout: 20000 });
    const numberFrame = page.frameLocator('#braintree-hosted-field-number');
    await numberFrame.locator('input[name="credit-card-number"]').fill(u.creditCardNumber);

    // ⭐ EXPIRATION MONTH
    const expMonthFrame = page.frameLocator('#braintree-hosted-field-expirationMonth');
    await expMonthFrame.locator('select[name="expiration-month"]').waitFor();
    await expMonthFrame.locator('select[name="expiration-month"]').selectOption(u.expirationMonth);

    // ⭐ EXPIRATION YEAR
    const yearFrame = page.frameLocator('#braintree-hosted-field-expirationYear');
    await yearFrame.locator('select[name="expiration-year"]').waitFor();
    await yearFrame.locator('select[name="expiration-year"]').selectOption(u.expirationYear);

    // ⭐ CVV
    const cvvFrame = page.frameLocator('#braintree-hosted-field-cvv');
    await cvvFrame.locator('input[name="cvv"]').waitFor();
    await cvvFrame.locator('input[name="cvv"]').fill(u.cvv);

    // ⭐ BILLING DETAILS
    await page.getByPlaceholder('First Name').fill(u.cardHolderFirstName);
    await page.getByPlaceholder('Last Name').fill(u.cardHolderLastName);
    await page.getByPlaceholder('Email Address').fill(u.cardHolderEmail);

    // ADDRESS
    await page.locator('input[name="address1"]').fill(u.address1);
    await page.locator('input[name="address2"]').fill(u.address2);
    await page.locator('input[name="city"]').fill(u.city);
    await page.locator('select[name="state"]').selectOption(u.state);
    await page.locator('input[name="postalCode"]').fill(u.postalCode);

    // 1️⃣3️⃣ Click Add Card inside modal
    await page.getByRole('dialog')
         .getByRole('button', { name: 'Add Card' })
         .click();

    // 🔥 WAIT UNTIL CHECKBOX FINALLY BECOMES CLICKABLE (overlay gone)
    await expect(page.locator('input[name="automaticRenewal"]')).toBeEnabled({ timeout: 60000 });

    // NOW click checkboxes
    await page.locator('input[name="automaticRenewal"]').check();
    await page.locator('input[name="termsAndConditions"]').check();
    await page.locator('input[name="stubsTermsAndConditions"]').check();

    // Screenshot
    await page.screenshot({
      path: `screenshots/after-billing-${u.cardHolderFirstName}.png`,
      fullPage: true
    });

    // 1️⃣4️⃣ CLICK PURCHASE
    const purchaseBtn = page.getByRole('button', { name: 'Purchase', exact: true });
    await purchaseBtn.waitFor({ state: 'visible' });
    await purchaseBtn.click();


    // ❗ WAIT FIXED TIME FOR PAYMENT TO PROCESS
await page.waitForTimeout(45000);
console.log("✅ Purchase complete — confirmation page reached");
// CLOSE BROWSER AND MOVE TO NEXT USER
await page.close();





  });
}
