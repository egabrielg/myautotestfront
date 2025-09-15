import BasePage from './basePage';
import { Page } from 'playwright';

export default class CheckoutCompletePage extends BasePage {
  completeHeader = '.complete-header';

  constructor(page: Page) {
    super(page);
  }

  async isComplete() {
    return this.page.isVisible(this.completeHeader);
  }
}
