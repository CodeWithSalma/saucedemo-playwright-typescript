import { test, expect } from './fixtures';
import { addProduct, openCartAndCheckout, enterCheckoutInfo, verifyCheckoutTotals } from './helpers/checkout';

test('TC-CHK-001 checkout details lead to order overview @smoke', async ({ authenticatedPage }) => {
  await addProduct(authenticatedPage, 'Sauce Labs Backpack');
  await openCartAndCheckout(authenticatedPage);
  await enterCheckoutInfo(authenticatedPage, {
    firstName: 'Dewi', lastName: 'Lestari', postalCode: '12345',
  });

  await expect(authenticatedPage).toHaveURL(/checkout-step-two\.html$/);
  await expect(authenticatedPage.getByTestId('title')).toHaveText('Checkout: Overview');
  await expect(authenticatedPage.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  await expect(authenticatedPage.getByText('$29.99', { exact: true })).toBeVisible();
});

const invalidCheckoutCases = [
  { id: 'TC-CHK-002', firstName: '', lastName: 'Lestari', postalCode: '12345', error: 'First Name is required' },
  { id: 'TC-CHK-003', firstName: 'Dewi', lastName: '', postalCode: '12345', error: 'Last Name is required' },
  { id: 'TC-CHK-004', firstName: 'Dewi', lastName: 'Lestari', postalCode: '', error: 'Postal Code is required' },
];

for (const scenario of invalidCheckoutCases) {
  test(`${scenario.id} checkout requires all customer information @regression`, async ({ authenticatedPage }) => {
    await addProduct(authenticatedPage, 'Sauce Labs Backpack');
    await openCartAndCheckout(authenticatedPage);
    await enterCheckoutInfo(authenticatedPage, scenario);

    await expect(authenticatedPage.getByTestId('error')).toContainText(scenario.error);
    await expect(authenticatedPage).toHaveURL(/checkout-step-one\.html$/);
  });
}

test('TC-CHK-009 verify totals for one item against independent catalog @regression', async ({ authenticatedPage }) => {
  await addProduct(authenticatedPage, 'Sauce Labs Backpack');
  await openCartAndCheckout(authenticatedPage);
  await enterCheckoutInfo(authenticatedPage, { firstName: 'Dewi', lastName: 'Lestari', postalCode: '12345' });

  await verifyCheckoutTotals(authenticatedPage, ['Sauce Labs Backpack']);
});

test('TC-CHK-010 verify totals for two items against independent catalog @regression', async ({ authenticatedPage }) => {
  await addProduct(authenticatedPage, 'Sauce Labs Backpack');
  await addProduct(authenticatedPage, 'Sauce Labs Bike Light');
  await expect(authenticatedPage.getByTestId('shopping-cart-badge')).toHaveText('2');

  await openCartAndCheckout(authenticatedPage);
  await enterCheckoutInfo(authenticatedPage, { firstName: 'Dewi', lastName: 'Lestari', postalCode: '12345' });

  await verifyCheckoutTotals(authenticatedPage, ['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
});

test('TC-CHK-013 verify one-item totals and complete order @smoke', async ({ authenticatedPage }) => {
  await addProduct(authenticatedPage, 'Sauce Labs Backpack');
  await openCartAndCheckout(authenticatedPage);
  await enterCheckoutInfo(authenticatedPage, { firstName: 'Dewi', lastName: 'Lestari', postalCode: '12345' });
  await verifyCheckoutTotals(authenticatedPage, ['Sauce Labs Backpack']);

  await authenticatedPage.getByTestId('finish').click();
  await expect(authenticatedPage.getByTestId('title')).toHaveText('Checkout: Complete!');
  await expect(authenticatedPage.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
});
