import { test, expect, Page } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { LoginUser } from '../models/login-user.model';

export class LoginFlow {
  constructor(
    private page: Page,
    private homePage: HomePage,
    private loginPage: LoginPage
  ) {}

  async accessLogin() {
    await test.step('Acessar página de login', async () => {
      await this.homePage.goto();
      await expect(this.page.locator('ul.navbar-nav')).toBeVisible();

      await this.homePage.clickSignupLogin();
      await expect(this.loginPage.newUserSignupTitle).toBeVisible();
    });
  }

  async login(user: LoginUser) {
    await test.step('Realizar login', async () => {
      await this.loginPage.signin(user.email, user.password);
      await expect(
        this.page.getByText('Logged in as')
      ).toBeVisible();
    });
  }

  async logout() {
    await test.step('Realizar logout', async () => {
      await this.page.getByRole('link', { name: 'Logout' }).click();
      await expect(this.loginPage.newUserSignupTitle).toBeVisible();
    });
  }
}
