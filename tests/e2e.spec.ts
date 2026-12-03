import { test, expect } from '@playwright/test';

const TEST_USER_EMAIL = 'test@test.ru';
const TEST_USER_PASSWORD = 'Qwerty';
const API_URL = 'http://localhost:5173/api';

test.describe('Authorization ', () => {

    let createUserEmail: string | null = null;

    test.afterAll(async ({ request }) => {

        if (!createUserEmail) return;

        await request.delete(`${API_URL}/users/by-email`, {
          data: { email: createUserEmail },
        });
        createUserEmail = null;
    });

  //Авторизация
  test('Authorization', async ({ page }) => {
    await page.goto('');
    await page.getByTestId('signInButton').click();
    await page.getByLabel('Email').fill(TEST_USER_EMAIL);
    await page.getByLabel('Пароль').fill(TEST_USER_PASSWORD);
    await page.getByTestId('signInOrSinUpButton').click();
    expect(page.getByTestId('signOutButton')).toBeVisible();
  });

  //Регистрация
    test('Reistrtion', async ({ page }) => {
        createUserEmail = `${Math.random().toString(18)}@test.ru`;
        

    await page.goto('');
    await page.getByTestId('signInButton').click();
    await page.getByTestId('register-button').click();
    await page.getByLabel('Имя:').fill('Test');
    await page.getByLabel('Email:').fill(createUserEmail);
    await page.getByLabel('Пароль:', { exact: true }).fill(TEST_USER_PASSWORD);
    await page.getByLabel('Повторите пароль:', { exact: true }).fill(TEST_USER_PASSWORD);
    await page.getByTestId('signInOrSinUpButton').click();
    expect(page.getByTestId('signOutButton')).toBeVisible();
  });
});


test.describe('Orders', () => {
    test.describe.configure({ mode: 'serial' });


test.afterEach(async ({ request }) => {
    await request.delete(`${API_URL}/orders/by-email`, {
        data: { email: TEST_USER_EMAIL },
    });
});    

  //Оформление заказа для авторизованноего пользователя
  test('My order with not auth user', async ({ page }) => {
    await page.goto('');
    await page.getByTestId('catCard_0').getByTestId('addToCartButton').click();
    await page.getByTestId('catModalAddToCardButton').click();
    await page.getByTestId('openCardButton').click();
    await page.getByTestId('goToCartPageButton').click();
    await page.getByTestId('makeOrderButton').click();
    await page.getByLabel('Email').fill(TEST_USER_EMAIL);
    await page.getByLabel('Пароль').fill(TEST_USER_PASSWORD);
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
    await page.getByLabel('Email').fill(TEST_USER_EMAIL);
    await page.getByLabel('Пароль').fill(TEST_USER_PASSWORD);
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
});
  
