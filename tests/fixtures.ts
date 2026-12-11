import { test as base, expect, Page } from '@playwright/test';

type Fixtures = {
  authenticatedPage: Page;
};

export const test = base.extend<Fixtures>({
  // Each test receives a fresh browser context and performs its own login.
  // This avoids test-order dependencies and shared mutable cart/session state.
  authenticatedPage: async ({ page }, use) => {
    await page.goto('/');
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await use(page);
  },
});

export { expect };
