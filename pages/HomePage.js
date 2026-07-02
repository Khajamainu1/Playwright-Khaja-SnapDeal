import { expect } from '@playwright/test';

export class HomePage
{
    constructor(page)
    {
        this.page=page;
        this.title = this.page.locator('div.HeaderStyle__HeaderLeftContent-sc-dc90d7cb-2 svg')
        this.searchBox = this.page.locator('#search-box-input')
        this.autosuggesstions = this.page.locator('.HeaderStyle__SuggestionContainer-sc-dc90d7cb-14');

    }

    async verifyTitleIsDisplayed()
    {
        await expect(this.title.nth(1)).toBeVisible();
      
    }


    async enterDataIntoSearchField(data)
    {
        await this.searchBox.fill(data);
        console.log(data, + ' is entered in to the seacrh box')
    }

    async selectOptionFromAutoSuggesstions(option)
    {
        await this.autosuggesstions.locator(' div').nth(option).click();
          console.log(option, + ' is selected from the auto suggesstion');
          await expect(this.page.locator('.search-result-txt-section').nth(0)).toBeVisible();
    }
}
