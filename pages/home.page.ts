import { Page, Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly signupLoginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
  }

  async goto() {
    await this.page.goto('', { waitUntil: 'domcontentloaded' });
  }

  async clickSignupLogin() {
    await this.signupLoginLink.click();
  }
}
