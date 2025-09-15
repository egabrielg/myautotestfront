import BasePage from './basePage';
import { Page } from 'playwright';

export default class CheckoutOverviewPage extends BasePage {
  finishBtn = '[data-test="finish"]';

  constructor(page: Page) {
    super(page);
  }

  async finish() {
    await this.page.click(this.finishBtn);
  }
}
