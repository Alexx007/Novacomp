import { Page } from '@playwright/test';

export const Maximize = (page: Page) => async () => {
  await page.setViewportSize({ width: 1920, height: 1080 });
};