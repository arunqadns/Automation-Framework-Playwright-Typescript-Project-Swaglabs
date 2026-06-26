
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { pageFixture } from "../fixtures/pageFixture";


      When('user add the {string} to the cart', async function (item) {

        // await page.waitForSelector("//div[text()='Sauce Labs Backpack']//ancestor::div[@class='inventory_item']//descendant::button");
        const element = pageFixture.page.locator(`//div[text()='${item}']//ancestor::div[@class='inventory_item']//descendant::button`);

         await element.click();
         pageFixture.logger.info(`User added the ${item} to the cart`);//logger-il log cheyyunnu. log file-il log aayirikkum.
           
         });
       
      
         Then('the cart badge should get updated', async function () {
         
                const badge = pageFixture.page.locator('.shopping_cart_badge');

    // badge visible ano check cheyyan
    await expect(badge).toBeVisible();

    // badge count fetch cheyyan
    const count = await badge.textContent();

    // count 1 aano check cheyyan (1 item add cheythal)
    expect(count).toBe("1");

    pageFixture.logger.info("Cart badge got updated with count 1");//logger-il log cheyyunnu. log file-il log aayirikkum.

          
                      
         });