import BasePage from './basePage';
import { Page } from 'playwright';

export default class LoginPage extends BasePage {
  username = '#user-name';
  password = '#password';
  loginBtn = '#login-button';
  errorContainer = '[data-test="error"]';

  constructor(page: Page) {
    super(page);
  }

  async login(user: string, pass: string) {
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.loginBtn);
  }

  async getError() {
    return this.page.textContent(this.errorContainer);
  }
}
