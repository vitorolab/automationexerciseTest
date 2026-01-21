import { expect, Page, test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { SignupPage } from '../pages/signup.page';
import { TestUser } from '../models/test-user.model';

export class RegisterFlow {
  constructor(
    private page: Page,
    private homePage: HomePage,
    private loginPage: LoginPage,
    private signupPage: SignupPage
  ) {}

  async accessSignup() {
    await test.step('Acessar página de cadastro', async () => {
      await this.homePage.goto();
      await expect(this.page.locator('ul.navbar-nav')).toBeVisible();

      await this.homePage.clickSignupLogin();
      await expect(this.loginPage.newUserSignupTitle).toBeVisible();
    });
  }

  async submitBasicSignup(user: TestUser) {
    await test.step('Informar nome e email', async () => {
      await this.loginPage.signup(user.name, user.email);
      await expect(
        this.page.getByText('ENTER ACCOUNT INFORMATION')
      ).toBeVisible();
    });
  }

  async fillAccountInformation(user: TestUser) {
    await test.step('Preencher dados da conta', async () => {
      await this.signupPage.fillAccountInformation(
        {
          emailInput: user.email,
          nameInput: user.name,
          password: user.password,
          dayOfBirth: user.dayOfBirth,
          monthOfBirth: user.monthOfBirth,
          yearOfBirth: user.yearOfBirth,
          firstName: user.firstName,
          lastName: user.lastName,
          company: user.company,
          address: user.address,
          address2: user.address2,
          country: user.country,
          state: user.state,
          city: user.city,
          zipcode: user.zipcode,
          mobileNumber: user.mobileNumber
        },
        user.title as 'Mr' | 'Mrs'
      );

      await this.signupPage.createAccountButton.click();
      await expect(this.page.getByText('ACCOUNT CREATED!')).toBeVisible();
      await this.page.getByText('Continue').click();
    });
  }

  async verifyLoggedUser(user: TestUser) {
    await test.step('Validar usuário logado', async () => {
      await expect(
        this.page.getByText(`Logged in as ${user.name}`)
      ).toBeVisible();
    });
  }

  async deleteAccount() {
    await test.step('Excluir conta criada', async () => {
      await this.page.getByRole('link', { name: 'Delete Account' }).click();
      await expect(this.page.getByText('ACCOUNT DELETED!')).toBeVisible();
    });
  }
}
