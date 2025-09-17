import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'expect';
import LoginPage from '../pages/loginPage';
import ProductsPage from '../pages/productsPage';
import CartPage from '../pages/cartPage';
import CheckoutStepOnePage from '../pages/checkoutStepOnePage';
import CheckoutOverviewPage from '../pages/checkoutOverviewPage';
import CheckoutCompletePage from '../pages/checkoutCompletePage';
import { CustomWorld } from '../../features/support/world';

Given('Al abrir el sitio web de Sauce Demo', async function (this: CustomWorld) {
  await this.page.goto(this.baseUrl);
});

When('Al iniciar sesión con {string} y password {string}', async function (this: CustomWorld, username: string, password: string) {
  const login = new LoginPage(this.page);
  await login.login(username, password);
});

Then('Debería ver la página de productos.', async function (this: CustomWorld) {
  const products = new ProductsPage(this.page);
  const loaded = await products.isLoaded();
  expect(loaded).toBeTruthy();
});

When('Al añadir el producto {string} al carrito.', async function (this: CustomWorld, productName: string) {
  const products = new ProductsPage(this.page);
  await products.addProductByName(productName);
});

When('Al abrir el carrito', async function (this: CustomWorld) {
  const products = new ProductsPage(this.page);
  await products.openCart();
});

Then('Debería ver {string} en el carrito', async function (this: CustomWorld, productName: string) {
  const cart = new CartPage(this.page);
  const present = await cart.hasProduct(productName);
  expect(present).toBeTruthy();
});

When('Al finalizar la compra con mi nombre {string}, apellido {string} y código postal {string}', async function (
  this: CustomWorld,
  first,
  last,
  postal
) {
  const cart = new CartPage(this.page);
  await cart.checkout();
  const stepOne = new CheckoutStepOnePage(this.page);
  await stepOne.fillCheckoutInfo(first, last, postal);
  const overview = new CheckoutOverviewPage(this.page);
  await overview.finish();
});

Then('Debería completar la compra y ver la confirmación.', async function (this: CustomWorld) {
  const complete = new CheckoutCompletePage(this.page);
  const done = await complete.isComplete();
  expect(done).toBeTruthy();
});

Then('debería ver un mensaje de error de inicio de sesión', async function (this: CustomWorld) {
  const login = new LoginPage(this.page);
  const error = await login.getError();
  expect(error).toBeTruthy();
});

Then('Debería ver un mensaje de error de bloqueo', async function (this: CustomWorld) {
  const login = new LoginPage(this.page);
  const error = await login.getError();
  expect(error).toContain('locked out');
});
