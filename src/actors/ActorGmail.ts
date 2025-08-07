import { Page } from '@playwright/test'; 

export class Actor {
  constructor(public name: string, public page: Page) {}

  async attemptsTo(...tasks: Array<() => Promise<void>>) {
    for (const task of tasks) {
      await task();
    }
  }
}
