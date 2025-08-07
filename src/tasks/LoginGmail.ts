import { Page } from '@playwright/test';

export const LoginGmail = (page: Page, email: string, password: string) => async () => {
  await page.fill('input[type="email"]', email);
  //await page.fill('input[name="password"]', password);
  await page.getByText('Next').click();
};

