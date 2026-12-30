import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { users } from '../data/users.js'; 
import { InventoryPage } from '../pages/InventoryPage.js';
import { constants } from '../data/constants.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckOutInfo } from '../pages/CheckOutInfo.js';

/** @type {LoginPage} */
let loginPage;
/** @type {InventoryPage} */
let inventoryPage;
/** @type {CartPage} */
let cartPage;
/** @type {CheckOutInfo} */
let checkoutInfoPage;



test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(users.standardUser.username, users.standardUser.password);

    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutInfoPage = new CheckOutInfo(page);



});

test('User can continue with checkout information form', async ({ page }) => {
       
       await inventoryPage.addProductToCart(constants.text.productsName);
       await inventoryPage.addProductToCart(constants.text.productsName2);
       await cartPage.goToCart();
       await cartPage.clickOnCheckout();
       await checkoutInfoPage.fillCheckoutInformation(constants.text.checkoutfirstName, constants.text.checkoutlastName, constants.text.checkoutpostalCode);
       await checkoutInfoPage.clickContinue();
       await expect(page).toHaveURL(constants.urls.checkout2);  


});

 