import { expect } from '@playwright/test';

export class ProductDetailsPage {

    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').BrowserContext} context
     */

     constructor(page) {

        this.page = page;
        this.productName = page.locator('h1');
       
    }


    async printProductName() {
        const name = await this.productName.nth(0).textContent();
        console.log(name);
    }

       
}