import { expect, test } from '@playwright/test';
import { DashboardPage } from '../pages/dashboard.page';

import { LoginPage } from '../pages/login.page';



test('admin can log in and navigate to the dashboard', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('/auth/login', { waitUntil: 'domcontentloaded' });
  await expect(loginPage.heading).toBeVisible();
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
//finish
