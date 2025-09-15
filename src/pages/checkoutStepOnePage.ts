import BasePage from './basePage';
import { Page } from 'playwright';

export default class CheckoutStepOnePage extends BasePage {
  firstName = '[data-test="firstName"]';
  lastName = '[data-test="lastName"]';
  postalCode = '[data-test="postalCode"]';
  continueBtn = '[data-test="continue"]';

  constructor(page: Page) {
    super(page);
  }

  async fillCheckoutInfo(first: string, last: string, postal: string) {
    await this.page.fill(this.firstName, first);
    await this.page.fill(this.lastName, last);
    await this.page.fill(this.postalCode, postal);
    await this.page.click(this.continueBtn);
  }
}
