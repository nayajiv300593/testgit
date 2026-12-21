import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get heading() {
    return this.page.getByRole('heading', { name: 'Login', exact: true });
  }

  get loginButton() {
    return this.page.getByRole('button', { name: 'Login', exact: true });
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.getByPlaceholder('Your email').fill(email);
    await this.page.getByPlaceholder('Your password').fill(password);
    await this.loginButton.click();
  }
}
