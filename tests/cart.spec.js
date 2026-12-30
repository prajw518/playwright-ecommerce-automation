import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { constants } from '../data/constants.js'; 
import { users } from '../data/users.js';
import { CartPage } from '../pages/CartPage.js';

/** @type {LoginPage} */
let loginPage;
/** @type {InventoryPage} */
let inventoryPage;
/** @type {CartPage} */
let cartPage;

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    
    await loginPage.open();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    

});

test('Added products appear correctly in the cart', async ({ page }) => {

    inventoryPage.addProductToCart(constants.text.productsName);
    inventoryPage.addProductToCart(constants.text.productsName2);


    await cartPage.goToCart();
    await expect(page).toHaveURL(constants.urls.cart);
    const itemNames = await cartPage.getAllCartNames();
    expect(itemNames).toEqual([constants.text.productsName, constants.text.productsName2]);

});

test('Added product can be removed from the cart', async ({ page }) => {

    inventoryPage.addProductToCart(constants.text.productsName);
    inventoryPage.addProductToCart(constants.text.productsName2);


    await cartPage.goToCart();

    await this.cartPage.removeProduct(constants.text.productsName);
    const count = await cartPage.getCartItemCount();
     expect(count).toBe(1);

});

test('Clicking checkout button navigates to checkout page', async ({ page }) => {

    inventoryPage.addProductToCart(constants.text.productsName);
    inventoryPage.addProductToCart(constants.text.productsName2);
    await cartPage.goToCart();
    await cartPage.clickOnCheckout();

}); 