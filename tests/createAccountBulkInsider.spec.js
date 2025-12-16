import { test } from '@playwright/test';
import fs from 'fs';
import { parse } from 'csv-parse/sync';

const file = fs.readFileSync('./data/stubsAccountcreation.csv');
const users = parse(file, { columns: true, skip_empty_lines: true });

for (const u of users) {
    console.log("Creating account for:", u.email);
  test(`Create account for ${u.email}`, async ({ page }) => {

    await page.goto('https://www.test04-amctheatres.com/sign-up/insider');

    await page.locator('#email').fill(u.email);
    await page.locator('input[name="password"]').fill(u.password);
    await page.locator('#first-name').fill(u.firstname);
    await page.locator('#last-name').fill(u.lastname);

    await page.locator('#date-month').selectOption(u.month);
    await page.locator('#date-day').selectOption(u.day);
    await page.locator('#date-year').selectOption(u.year);

    await page.locator('input[name="favoriteTheatre"]').fill(u.favoriteTheatre);
    await page.keyboard.press('Enter');

    await page.waitForSelector(`label:has-text("${u.favoriteTheatre}")`);
    await page.locator(`label:has-text("${u.favoriteTheatre}")`).click({ force: true });

    await page.locator('[data-modal-body="true"] button:has-text("Continue")').click();

    await page.locator('input[name="termsAndConditions.0"]').check();
    await page.locator('form button[type="submit"]:has-text("Continue")').click();

    await page.waitForTimeout(10000);
  });
}
