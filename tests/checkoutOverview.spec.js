import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { users } from '../data/users.js'; 
import { InventoryPage } from '../pages/InventoryPage.js';
import { constants } from '../data/constants.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckOutInfo } from '../pages/CheckOutInfo.js';
import { CheckoutOverview } from '../pages/CheckoutOverview.js';

/** @type {LoginPage} */
let loginPage;
/** @type {InventoryPage} */
let inventoryPage;
/** @type {CartPage} */
let cartPage;
/** @type {CheckOutInfo} */
let checkoutInfoPage;
/**@type {CheckoutOverview} */
let checkoutOverviewPage;


test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(users.standardUser.username, users.standardUser.password);

     inventoryPage = new InventoryPage(page);
     cartPage = new CartPage(page);
     checkoutInfoPage = new CheckOutInfo(page);
     checkoutOverviewPage = new CheckoutOverview(page);

});

test('the total is calculated correctly', async ({ page }) => {
    
           await inventoryPage.addProductToCart(constants.text.productsName);
           await inventoryPage.addProductToCart(constants.text.productsName2);
           await cartPage.goToCart();
           await cartPage.clickOnCheckout();
           await checkoutInfoPage.fillCheckoutInformation(constants.text.checkoutfirstName, constants.text.checkoutlastName, constants.text.checkoutpostalCode);
           await checkoutInfoPage.clickContinue();
           const total = await checkoutOverviewPage.getTotal();
           const itemTotal = await checkoutOverviewPage.getItemTotal();
           const tax = await checkoutOverviewPage.getTax();

            expect(total).toBeCloseTo(itemTotal+tax, 2);
           
           await checkoutOverviewPage.clickFinishButton();
           const message = await checkoutOverviewPage.getSuccessMessage();
           await  expect(checkoutOverviewPage.successMessage).toHaveText('Thank you for your order!');
});


