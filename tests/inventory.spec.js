import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { constants } from '../data/constants.js'; 
import { users } from '../data/users.js';



/** @type {LoginPage} */
let loginPage;
/** @type {InventoryPage} */
let inventoryPage;

test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(users.standardUser.username, users.standardUser.password);
    inventoryPage = new InventoryPage(page);

});

test('cart badge updates when item is added to cart', async ({ page }) => {
     
    inventoryPage.addProductToCart(constants.text.productsName);
    inventoryPage.addProductToCart(constants.text.productsName2) ;
    const cartcount = await inventoryPage.getCartBadgeCount();
    expect(cartcount).toBe(2);


});

test('Products can be sorted by price low to high', async ({ page }) => {
   
    inventoryPage.sortBy(constants.sortOptions.priceLowToHigh);
    const prices = await inventoryPage.getAllProductPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices); 
    
});