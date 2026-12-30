export class CartPage{
    constructor(page){
        this.page = page;
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.itemNames = page.locator('[data-test="inventory_item_name"]');
        this.cartItems = page.locator('[data-test="inventory_item_name"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }
    

    async goToCart(){
        await this.cartLink.click();
    }

    async getAllCartNames(){

        return await this.itemNames.allTextContents();
    }

    

    async removeProduct(productName){
        const item = this.getCartItem(productName);
        await item.getByRole('button', { name: 'Remove' }).click();
    } 

    getCartItem(productName){
        return this.cartItems.filter({ hasText: productName });
    }

    async getCartItemCount(){
        return await this.cartItems.count();
 
}  

    async clickOnCheckout(){
        await this.checkoutButton.click();
}

}
