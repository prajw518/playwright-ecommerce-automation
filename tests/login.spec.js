import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { users } from '../data/users.js';
import { constants } from '../data/constants.js';

/** @type {LoginPage} */
let loginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
});

test('User can login with valid credentials @smoke', async ({ page }) => {
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    await expect(page).toHaveURL(constants.urls.inventory);
    await expect(page.locator('.title')).toHaveText(constants.text.productsTitle);
});   