import { Page,expect } from '@playwright/test';

export const OpenGmail = (page: Page) => async () => {
   await page.goto('https://accounts.google.com/');

  expect(page.locator('[type="email"]')).toBeVisible();

};