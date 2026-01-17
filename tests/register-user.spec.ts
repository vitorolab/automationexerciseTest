import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { createTestUser } from '../utils/test-user.factory';
import { SignupPage } from '../pages/signup.page';

test('Register User', async ({ page }) => {
  const user = createTestUser();

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const signupPage = new SignupPage(page);

  await homePage.goto();

  await expect(page.locator('ul.navbar-nav')).toBeVisible();

  await homePage.clickSignupLogin();

  await expect(loginPage.newUserSignupTitle).toBeVisible();

  await loginPage.signup(user.name, user.email);

  await expect(page.getByText('ENTER ACCOUNT INFORMATION')).toBeVisible();

  await signupPage.fillAccountInformation({ 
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
    }, user.title as 'Mr' | 'Mrs');

    await signupPage.createAccountButton.click();

    await expect(page.getByText('ACCOUNT CREATED!')).toBeVisible();
    await page.getByText('Continue').click();

    await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

    await page.getByRole('link', { name: 'Delete Account' }).click();
    await expect(page.getByText('ACCOUNT DELETED!')).toBeVisible();
});
