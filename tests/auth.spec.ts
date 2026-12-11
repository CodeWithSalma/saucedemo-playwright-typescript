import { test, expect } from './fixtures';

test('TC-LOG-001 valid user can login and sees all six products @smoke', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});

test('TC-LOG-002 invalid password shows authentication error @regression', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('wrong_password');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('error')).toContainText(
    'Username and password do not match any user in this service',
  );
});

test('TC-LOG-004 empty username shows required validation @regression', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('error')).toContainText('Username is required');
});

test('TC-LOG-005 empty password shows required validation @regression', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('error')).toContainText('Password is required');
});

test('TC-LOG-007 locked out user cannot login @regression', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('username').fill('locked_out_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('error')).toContainText('Sorry, this user has been locked out.');
});

test('TC-LOG-015 unauthenticated user cannot open inventory URL @regression', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.getByTestId('error')).toContainText(
    "You can only access '/inventory.html' when you are logged in.",
  );
});

test('TC-LOG-016 logout returns to login page and clears login fields @smoke', async ({ authenticatedPage }) => {
  await authenticatedPage.locator('#react-burger-menu-btn').click();
  await authenticatedPage.getByTestId('logout-sidebar-link').click();

  await expect(authenticatedPage).toHaveURL('/');
  await expect(authenticatedPage.getByTestId('username')).toHaveValue('');
  await expect(authenticatedPage.getByTestId('password')).toHaveValue('');
});
