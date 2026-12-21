import { expect, test } from '@playwright/test';
import { DashboardPage } from '../pages/dashboard.page';

import { LoginPage } from '../pages/login.page';



test('admin can log in and navigate to the dashboard', async ({ page }) => {
  await page.goto(process.env.BASE_URL!);
  await page.getByRole('link', { name: 'Sign in', exact: true }).click();


  const loginPage = new LoginPage(page);
  await loginPage.login(
    process.env.ADMIN_EMAIL!,
    process.env.ADMIN_PASSWORD!
  );



  const dashboardPage = new DashboardPage(page);
  await expect(
    dashboardPage.heading,
    'The dashboard heading should be visible after login',
  ).toBeVisible();
});
