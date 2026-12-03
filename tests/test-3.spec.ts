import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByTestId('catCard_0').getByRole('button', { name: 'Добавить в корзину' }).click();
  await page.locator('.cat-modal__footer > button:nth-child(2)').click();
  await page.getByRole('button', { name: 'Корзина (1)' }).click();
  await page.getByRole('button', { name: 'Перейти к оформлению' }).click();
  await page.getByRole('button', { name: 'Оформить заказ' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('test@test.ru');
  await page.getByRole('textbox', { name: 'Email:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Пароль:' }).fill('Qwerty');
  await page.getByTestId('signInOrSinUpButton').click();
  await page.getByRole('textbox', { name: 'Город*:' }).click();
  await page.getByRole('textbox', { name: 'Город*:' }).fill('Moscow');
  await page.getByRole('textbox', { name: 'Город*:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Улица*:' }).fill('Lenina');
  await page.getByRole('textbox', { name: 'Улица*:' }).press('Tab');
  await page.getByRole('textbox', { name: 'Дом*:' }).fill('1');
  await page.getByRole('textbox', { name: 'Квартира:' }).click();
  await page.getByRole('textbox', { name: 'Квартира:' }).fill('1');
  await page.getByRole('textbox', { name: 'Комментарий курьеру:' }).click();
  await page.getByRole('textbox', { name: 'Комментарий курьеру:' }).fill('Comment');
  await page.getByRole('textbox', { name: 'Квартира:' }).click();
  await page.getByRole('button', { name: 'Подтвердить заказ' }).click();
  await page.getByRole('button', { name: 'Закрыть' }).click();
  await page.getByRole('link', { name: 'Мои заказы' }).click();
});