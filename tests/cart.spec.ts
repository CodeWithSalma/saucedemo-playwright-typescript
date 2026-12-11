import { test, expect } from './fixtures';
import { addProduct } from './helpers/checkout';

test('TC-CRT-001 add backpack to an empty cart @smoke', async ({ authenticatedPage }) => {
  await authenticatedPage.locator('#react-burger-menu-btn').click();
  await authenticatedPage.getByTestId('reset-sidebar-link').click();
  await addProduct(authenticatedPage, 'Sauce Labs Backpack');

  await expect(authenticatedPage.getByTestId('shopping-cart-badge')).toHaveText('1');
});

test('TC-CRT-004 add and remove a product from inventory @regression', async ({ authenticatedPage }) => {
  // Katalon TC-CRT-004 starts from TC-CRT-001, where the backpack is already in the cart.
  await addProduct(authenticatedPage, 'Sauce Labs Backpack');
  await addProduct(authenticatedPage, 'Sauce Labs Bike Light');
  await expect(authenticatedPage.getByTestId('shopping-cart-badge')).toHaveText('2');

  const bikeLight = authenticatedPage.locator('[data-test="inventory-item"]')
    .filter({ has: authenticatedPage.getByText('Sauce Labs Bike Light', { exact: true }) });
  await bikeLight.getByRole('button', { name: 'Remove' }).click();

  await expect(authenticatedPage.getByTestId('shopping-cart-badge')).toHaveText('1');
  await expect(bikeLight.getByRole('button', { name: 'Add to cart' })).toBeVisible();
});

test('TC-CRT-005 remove one item from cart and continue shopping @regression', async ({ authenticatedPage }) => {
  await addProduct(authenticatedPage, 'Sauce Labs Backpack');
  await addProduct(authenticatedPage, 'Sauce Labs Bike Light');
  await authenticatedPage.getByTestId('shopping-cart-link').click();

  const backpackRow = authenticatedPage.locator('[data-test="inventory-item"]')
    .filter({ has: authenticatedPage.getByText('Sauce Labs Backpack', { exact: true }) });
  await backpackRow.getByRole('button', { name: 'Remove' }).click();

  await expect(backpackRow).toHaveCount(0);
  await expect(authenticatedPage.getByTestId('shopping-cart-badge')).toHaveText('1');
  await authenticatedPage.getByTestId('continue-shopping').click();

  const backpackCard = authenticatedPage.locator('[data-test="inventory-item"]')
    .filter({ has: authenticatedPage.getByText('Sauce Labs Backpack', { exact: true }) });
  await expect(backpackCard.getByRole('button', { name: 'Add to cart' })).toBeVisible();
});
