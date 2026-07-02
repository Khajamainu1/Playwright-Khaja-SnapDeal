import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AddCartPage } from '../pages/AddCartPage';
import { SearchResultPage } from '../pages/SearchResultPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';

test('Add To Cart', async({page, context})=>
{
    const homePage = new HomePage(page);
    const addCartPage = new AddCartPage(page);
    const searchResultPage = new SearchResultPage(page, context);
    await page.goto('https://www.snapdeal.com/');

    await homePage.verifyTitleIsDisplayed();
    await homePage.enterDataIntoSearchField('mens shirts');
    await homePage.selectOptionFromAutoSuggesstions(1);
    // Opens the new tab and returns its Page object
    const newPage = await searchResultPage.selectFirstProduct();

    // Create the page object for the new tab
    const productDetailsPage = new ProductDetailsPage(newPage);
    await productDetailsPage.printProductName();

})