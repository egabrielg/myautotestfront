import BasePage from './basePage';
import { Page } from 'playwright';

export default class ProductsPage extends BasePage {
  inventoryContainer = '.inventory_list';
  cartBadge = '.shopping_cart_badge';

  constructor(page: Page) {
    super(page);
  }

  async isLoaded() {
    return this.page.isVisible(this.inventoryContainer);
  }

  async addProductByName(name: string) {
    const addBtn = `//div[@class='inventory_item' and .//div[@class='inventory_item_name' and normalize-space(text())='${name}']]//button`;
    await this.page.click(addBtn);
  }

  async openCart() {
    await this.page.click('.shopping_cart_link');
  }
}
