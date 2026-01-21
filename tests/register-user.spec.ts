import { test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { SignupPage } from '../pages/signup.page';
import { createTestUser } from '../factories/test-user.factory';
import { RegisterFlow } from '../flows/register.flow';


test('Register User', async ({ page }) => {
  const user = createTestUser();

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const signupPage = new SignupPage(page);

  const registerFlow = new RegisterFlow(
    page,
    homePage,
    loginPage,
    signupPage
  );

  await registerFlow.accessSignup();
  await registerFlow.submitBasicSignup(user);
  await registerFlow.fillAccountInformation(user);
  await registerFlow.verifyLoggedUser(user);
  await registerFlow.deleteAccount();
});
