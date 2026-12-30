export class CheckoutOverview  {
        constructor(page) {
        this.page = page;
        this.itemTotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.successMessage= page.locator('[data-test="complete-header"]');



    }

    async getItemTotal(){
        const text = await this.itemTotal.textContent();
        return  parseFloat(text.replace('Item total: $', ''));

    }

    async getTax(){
        const text = await this.tax.textContent();
        return parseFloat(text.replace('Tax: $', ''));
    }
    async getTotal(){
        const text = await this.total.textContent();
        return parseFloat(text.replace('Total: $', ''));
    }

    async clickFinishButton(){

        await this.finishButton.click();


    }

    async getSuccessMessage(){

        return this.successMessage.textContent();


    }


}