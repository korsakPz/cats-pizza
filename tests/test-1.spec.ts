import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByTestId('signInButton').click();
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('test1@test.ru');
  await page.getByRole('textbox', { name: 'Пароль:' }).click();
  await page.getByRole('textbox', { name: 'Пароль:' }).fill('qwerty');
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('test@test.ru');
  await page.getByTestId('signInOrSinUpButton').click();
});