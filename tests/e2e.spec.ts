import { test, expect } from '@playwright/test';

//Авторизация
test('Authorization', async ({ page }) => {
  await page.goto('');
  await page.getByTestId('signInButton').click();
  await page.getByLabel('Email').fill('test@test.ru');
  await page.getByLabel('Пароль').fill('Qwerty');
  await page.getByTestId('signInOrSinUpButton').click();    
  expect(page.getByTestId('signOutButton')).toBeVisible();
});

//Регистрация
test('Reistrtion', async ({ page }) => {
  await page.goto('');
  await page.getByTestId('signInButton').click();
  await page.getByTestId('register-button').click();
  await page.getByLabel('Имя:').fill('Test');
  await page.getByLabel('Email:').fill(`${Math.random().toString(18)}@test.ru`);
  await page.getByLabel('Пароль:', {exact: true}).fill('Qwerty');
  await page.getByLabel('Повторите пароль:', { exact: true }).fill('Qwerty');
  await page.getByTestId('signInOrSinUpButton').click();
  expect(page.getByTestId('signOutButton')).toBeVisible();
});

//Оформление заказа для неавторизованноего пользователя
test('My order with login', async ({ page }) => {
  await page.goto('');
  await page.getByTestId('catCard_0').getByTestId('addToCartButton').click();
  await page.getByTestId('catModalAddToCardButton').click();
  await page.getByTestId('openCardButton').click();
  await page.getByTestId('goToCartPageButton').click();
  await page.getByTestId('makeOrderButton').click();
  await page.getByLabel('Email').fill('test@test.ru');
  await page.getByLabel('Пароль').fill('Qwerty');
  await page.getByTestId('signInOrSinUpButton').click();    
  await page.getByLabel('Город*:').fill('Moscow');
  await page.getByLabel('Улица*:').fill('Lenina');
  await page.getByLabel('Дом*:').fill('1');
  await page.getByLabel('Квартира:').fill('1');
  await page.getByLabel('Комментарий курьеру:').fill('Comment');
  await page.getByTestId('apruvOrderButton').click();
  await expect(page.getByTestId('modal-title')).toHaveText('Заказ оформлен');
  await page.getByTestId('closeSubmittedModalButton').click();
  await page.getByTestId('openOrdersButton').click();
  await expect(page.getByTestId('ordersList').getByRole('listitem').first()).toBeVisible();
});
  
//Оформление заказа для авторизованноего пользователя
test('My order with not auth user', async ({ page }) => {
  await page.goto('');
  await page.getByTestId('catCard_0').getByTestId('addToCartButton').click();
  await page.getByTestId('catModalAddToCardButton').click();
  await page.getByTestId('openCardButton').click();
  await page.getByTestId('goToCartPageButton').click();
  await page.getByTestId('makeOrderButton').click();
  await page.getByLabel('Email').fill('test@test.ru');
  await page.getByLabel('Пароль').fill('Qwerty');
  await page.getByTestId('signInOrSinUpButton').click();    
  await page.getByLabel('Город*:').fill('Moscow');
  await page.getByLabel('Улица*:').fill('Lenina');
  await page.getByLabel('Дом*:').fill('1');
  await page.getByLabel('Квартира:').fill('1');
  await page.getByLabel('Комментарий курьеру:').fill('Comment');
  await page.getByTestId('apruvOrderButton').click();
  await expect(page.getByTestId('modal-title')).toHaveText('Заказ оформлен');
  await page.getByTestId('closeSubmittedModalButton').click();
  await page.getByTestId('openOrdersButton').click();
  await expect(page.getByTestId('ordersList').getByRole('listitem').first()).toBeVisible();
});
  
//Оформление заказа для авторизованного пользователя
test('My order with auth user', async ({ page }) => {
    await page.goto('');
    await page.getByTestId('signInButton').click();
    await page.getByLabel('Email').fill('test@test.ru');
    await page.getByLabel('Пароль').fill('Qwerty');
    await page.getByTestId('signInOrSinUpButton').click();
    await page.getByTestId('catCard_0').getByTestId('addToCartButton').click();
    await page.getByTestId('catModalAddToCardButton').click();
    await page.getByTestId('openCardButton').click();
    await page.getByTestId('goToCartPageButton').click();
    await page.getByTestId('makeOrderButton').click();
    await page.getByLabel('Город*:').fill('Moscow');
    await page.getByLabel('Улица*:').fill('Lenina');
    await page.getByLabel('Дом*:').fill('1');
    await page.getByLabel('Квартира:').fill('1');
    await page.getByLabel('Комментарий курьеру:').fill('Comment');
    await page.getByTestId('apruvOrderButton').click();
    await expect(page.getByTestId('modal-title')).toHaveText('Заказ оформлен');
    await page.getByTestId('closeSubmittedModalButton').click();
    await page.getByTestId('openOrdersButton').click();
    await expect(page.getByTestId('ordersList').getByRole('listitem').first()).toBeVisible();
});