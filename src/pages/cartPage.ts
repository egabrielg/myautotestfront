import BasePage from './basePage';
import { Page } from 'playwright';

export default class CartPage extends BasePage {
  cartItem = '.cart_item';
  checkoutBtn = '[data-test="checkout"]';

  constructor(page: Page) {
    super(page);
  }

  async hasProduct(name: string) {
    const selector = `//div[@class='cart_item']//div[@class='inventory_item_name' and normalize-space(text())='${name}']`;
    return this.page.isVisible(selector);
  }

  async checkout() {
    await this.page.click(this.checkoutBtn);
  }
}
