import { Page } from '@playwright/test';


export const SuspenseTitles = async (page: Page): Promise<string[]> => {
  await page.goto('https://www.netflix.com/browse/genre/448');

  const firstCollection = page.locator('[data-uia="collections-row"]').nth(0);
  await firstCollection.waitFor();

  const allTitles = await firstCollection.locator('.nm-collections-title-name').allTextContents();
  if (allTitles.length === 0) {
    throw new Error('No titles found in the suspense genre.');
  }
  return allTitles.slice(0, 3);
};
