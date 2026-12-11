import { expect, Page } from '@playwright/test';
import { expectedTotals, ProductName } from '../data/catalog';

export async function addProduct(page: Page, product: ProductName) {
  const productCard = page.locator('[data-test="inventory-item"]')
    .filter({ has: page.getByText(product, { exact: true }) });
  await productCard.getByRole('button', { name: 'Add to cart' }).click();
}

export async function openCartAndCheckout(page: Page) {
  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/cart\.html$/);
  await page.getByTestId('checkout').click();
  await expect(page).toHaveURL(/checkout-step-one\.html$/);
}

export async function enterCheckoutInfo(
  page: Page,
  data: { firstName: string; lastName: string; postalCode: string },
) {
  await page.getByTestId('firstName').fill(data.firstName);
  await page.getByTestId('lastName').fill(data.lastName);
  await page.getByTestId('postalCode').fill(data.postalCode);
  await page.getByTestId('continue').click();
}

export async function verifyCheckoutTotals(page: Page, items: ProductName[]) {
  const totals = expectedTotals(items);
  await expect(page.getByTestId('subtotal-label')).toHaveText(`Item total: ${totals.itemTotal}`);
  await expect(page.getByTestId('tax-label')).toHaveText(`Tax: ${totals.tax}`);
  await expect(page.getByTestId('total-label')).toHaveText(`Total: ${totals.total}`);
}
