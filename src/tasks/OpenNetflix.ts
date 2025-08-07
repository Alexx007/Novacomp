import { Page,expect } from '@playwright/test';

export const OpenNetflix = (page: Page) => async () => {
  await page.goto('/login');

  expect(page.locator('[type="submit"]')).toBeVisible();

};