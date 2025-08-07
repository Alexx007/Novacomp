import { Page } from '@playwright/test';

export const LoginNetflix = (page: Page, email: string, password: string) => async () => {
  await page.fill('input[name="userLoginId"]', email);
  await page.fill('input[name="password"]', password);
  await page.click('[type="submit"]');
  
};
