import { test } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { existingTestUser } from '../fixtures/login-users.fixture';
import { LoginFlow } from '../flows/login.flow';



test('Login User', async ({ page }) => {
  const user = existingTestUser();

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);

  const loginFlow = new LoginFlow(page, homePage, loginPage);

  await loginFlow.accessLogin();
  await loginFlow.login(user);
  await loginFlow.logout();
});
