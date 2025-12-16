import { test } from '@playwright/test';
import fs from 'fs';
import { parse } from 'csv-parse/sync';

const fileData = fs.readFileSync('data/users.csv');
const users = parse(fileData, { columns: true });

users.forEach(u => {
  test(`Login for ${u.email}`, async ({ page }) => {

    await page.goto('https://www.test04-amctheatres.com/');

    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.getByLabel('Email').fill(u.email);
    await page.getByLabel('Password').fill(u.password);
    await page.getByText('Sign in', { exact: true }).click();

    await page.waitForTimeout(4000);
await page.goto('https://www.test04-amctheatres.com/my-amc/profile');
    await page.waitForTimeout(2000);
//await page.locator('input[name="mobilePhoneNumber"]').fill('5551234567');
await page.locator('input[name="mobilePhoneNumber"]').fill(u.phone);
// Click Save Changes under phone section ONLY
await page.locator('input[name="mobilePhoneNumber"]')
    .locator('xpath=ancestor::form')
    .getByRole('button', { name: 'Save Changes' })
    .click();

await page.waitForTimeout(2000);
await page.goto('https://www.test04-amctheatres.com/my-amc');
    await page.waitForTimeout(2000);
const accountNumber = await page.locator('span.text-200.caption').innerText();
console.log("Account Number:",u.email,+" "+ accountNumber);

console.log("Creating account for:", u.email);
await page.waitForTimeout(15000);


  });
});
