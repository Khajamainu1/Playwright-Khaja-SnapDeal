import { expect } from '@playwright/test';

export class SearchResultPage {

    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').BrowserContext} context
     */

    constructor(page, context) {

        this.page = page;
        this.context = context;
        this.productList = this.page.locator(
            'section.js-section div.product-tuple-description'
        );
      
    }

    async selectFirstProduct() {

       const [newPage] = await Promise.all([
            this.context.waitForEvent('page'),
            this.productList.first().click()
        ]);

        await newPage.waitForLoadState();

        await expect(newPage.locator('h1').first()).toBeVisible();

        return newPage;
    }

   
}