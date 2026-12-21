import { expect, test } from '@playwright/test';
import { DashboardPage } from '../pages/dashboard.page';
import { LoginPage } from '../pages/login.page';
//dashboard test
test('admin can log out and cannot access the dashboard', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const loginPage = new LoginPage(page);

  await page.goto('/admin/dashboard');
  await Promise.race([
    dashboardPage.heading.waitFor({ state: 'visible' }),
    loginPage.heading.waitFor({ state: 'visible' }),
  ]);

  if (await loginPage.heading.isVisible()) {
    await loginPage.login(
      process.env.ADMIN_EMAIL!,
      process.env.ADMIN_PASSWORD!,
    );
  }

  await expect(dashboardPage.heading).toBeVisible();
  await dashboardPage.openUserMenu();
  await dashboardPage.signOut();

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(loginPage.heading).toBeVisible();
  await expect(dashboardPage.heading).not.toBeVisible();

  await page.goto('/admin/dashboard');

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(loginPage.heading).toBeVisible();
  await expect(dashboardPage.heading).not.toBeVisible();
});
