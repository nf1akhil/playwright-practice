
import { test, expect } from '@playwright/test';

test.describe('Login Module', () => {

  test('Valid login', async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('Invalid login', async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('wrong_password');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error')).toBeVisible();

    await expect(page.getByTestId('error')).toContainText(
      'Username and password do not match'
    );
  });

});
