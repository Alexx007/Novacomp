import { test } from '@playwright/test';
import { Actor } from '../src/actors/Actor';
import { OpenNetflix } from '../src/tasks/OpenNetflix';
import { LoginNetflix } from '../src/tasks/LoginNetflix';
import { Maximize } from '../src/tasks/Maximize';
import { CurrentUrl } from '../src/questions/CurrentUrl';
import { SuspenseTitles } from '../src/questions/SuspenseTitles';
import { Print } from '../src/utils/Print';
import dotenv from 'dotenv';
dotenv.config();

test('Netflix login and capture suspense titles', async ({ page }) => {
  const actor = new Actor('Nelson Challenge', page);
  const email = process.env.USER_EMAIL;
  const password = process.env.USER_PASSWORD;

  if (!email || !password) {
    throw new Error('USER_EMAIL and USER_PASSWORD must be set in environment variables.');
  }
  await actor.attemptsTo(
    Maximize(page),
    OpenNetflix(page),
    LoginNetflix(page, email, password)
    
  );
  const url = await CurrentUrl(page);
  Print(`Current URL: ${url}`);

  const titles = await SuspenseTitles(page);
  Print('Suspense Titles:');
  titles.forEach(t => Print(t));
});