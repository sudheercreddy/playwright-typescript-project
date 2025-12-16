import { test, expect } from '@playwright/test';

test('AMC Login Test', async ({ page }) => {

  await page.goto('https://www.test04-amctheatres.com/');

  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.getByLabel('Email').fill('yourEmail@test.com');

  await page.getByLabel('Password').fill('Password123!');

  // FIXED: Click the correct submit button
 await page.getByText('Sign in', { exact: true }).click();
 await page.waitForTimeout(2000); 

});

