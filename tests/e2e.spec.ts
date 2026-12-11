import { test, expect } from './fixtures';
import { addProduct, openCartAndCheckout, enterCheckoutInfo, verifyCheckoutTotals } from './helpers/checkout';

test('TC-E2E-001 complete purchase, verify confirmation, and logout @smoke', async ({ authenticatedPage }) => {
  await addProduct(authenticatedPage, 'Sauce Labs Backpack');
  await addProduct(authenticatedPage, 'Sauce Labs Bike Light');
  await expect(authenticatedPage.getByTestId('shopping-cart-badge')).toHaveText('2');

  await openCartAndCheckout(authenticatedPage);
  await enterCheckoutInfo(authenticatedPage, { firstName: 'Dewi', lastName: 'Lestari', postalCode: '12345' });
  await verifyCheckoutTotals(authenticatedPage, ['Sauce Labs Backpack', 'Sauce Labs Bike Light']);

  await authenticatedPage.getByTestId('finish').click();
  await expect(authenticatedPage.getByTestId('title')).toHaveText('Checkout: Complete!');
  await expect(authenticatedPage.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  await expect(authenticatedPage.getByText(
    'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
  )).toBeVisible();
  await expect(authenticatedPage.getByTestId('pony-express')).toBeVisible();
  await expect(authenticatedPage.getByTestId('generate-pdf-order')).toBeVisible();

  await authenticatedPage.getByTestId('back-to-products').click();
  await authenticatedPage.locator('#react-burger-menu-btn').click();
  await authenticatedPage.getByTestId('logout-sidebar-link').click();
  await expect(authenticatedPage).toHaveURL('/');
});
