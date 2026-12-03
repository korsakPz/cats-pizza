import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByTestId('signInButton').click();
  await page.getByTestId('register-button').click();
  await page.getByRole('textbox', { name: 'Имя:' }).click();
  await page.getByRole('textbox', { name: 'Имя:' }).fill('Stepan');
  await page.getByRole('textbox', { name: 'Имя:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email:' }).fill('stepan@test.ru');
  await page.getByRole('textbox', { name: 'Email:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Пароль:', exact: true }).fill('Qwerty');
  await page.getByRole('textbox', { name: 'Пароль:', exact: true }).press('Tab');
  await page.getByRole('textbox', { name: 'Повторите пароль:' }).fill('Qwerty');
  await page.getByTestId('signInOrSinUpButton').click();
});