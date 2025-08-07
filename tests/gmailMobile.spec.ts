import { test } from '@playwright/test';
import { Actor } from '../src/actors/ActorGmail';
import { OpenGmail } from '../src/tasks/OpenGmail';
import { LoginGmail } from '../src/tasks/LoginGmail';
const { devices } = require('playwright');
import dotenv from 'dotenv';
dotenv.config();


test('Gmail login in Mobile size', async ({ page }) => {

  const actor = new Actor('Nelson Challenge', page);
  const email = process.env.GMAIL_EMAIL;
  const password = process.env.USER_PASSWORD;

  if (!email || !password) {
    throw new Error('USER_EMAIL and USER_PASSWORD must be set in environment variables.');
  }
  await actor.attemptsTo(
    OpenGmail(page),
    LoginGmail(page, email, password)
  );
});