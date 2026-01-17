import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly newUserSignupTitle: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly signupButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newUserSignupTitle = page.getByText('New User Signup!');
    
    this.nameInput = page.getByPlaceholder('Name');
    this.emailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.getByRole('button', { name: 'Signup' });
  }

  async signup(name: string, email: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.signupButton.click();
  }
}
