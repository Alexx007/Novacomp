import { Page } from '@playwright/test';

export const CurrentUrl = async (page: Page): Promise<string> => {
  return page.url();
};