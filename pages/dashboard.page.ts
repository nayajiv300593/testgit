import { Page } from '@playwright/test';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', {
      name: 'Sales over the years',
      exact: true,
    });
  }

  async openUserMenu(): Promise<void> {
    const mainMenu = this.page.getByRole('menubar', { name: 'Main menu' });

    if (!(await mainMenu.isVisible())) {
      await this.page
        .getByRole('button', { name: 'Toggle navigation', exact: true })
        .click();
    }

    await mainMenu
      .getByRole('menuitem')
      .last()
      .getByRole('button')
      .click();
  }

  async signOut(): Promise<void> {
    await this.page.getByText('Sign out', { exact: true }).click();
  }
}
