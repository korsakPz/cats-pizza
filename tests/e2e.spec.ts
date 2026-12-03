//Авторизация
//Регистрация
//Оформление заказа для неавторизованного пользователя
//Оформление заказа для авторизованного пользователя

import { test, expect } from '@playwright/test';

test('Authorization', async ({ page }) => {
  await page.goto('');
  await page.getByTestId('signInButton').click();
  await page.getByLabel('Email').fill('test@test.ru');
  await page.getByLabel('Пароль').fill('Qwerty');
  await page.getByTestId('signInOrSinUpButton').click();    
  expect(page.getByTestId('signOutButton')).toBeVisible();
});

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
