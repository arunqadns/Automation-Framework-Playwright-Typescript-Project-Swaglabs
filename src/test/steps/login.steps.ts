import { Given,When,Then,setDefaultTimeout } from "@cucumber/cucumber"
import { expect } from "@playwright/test";
import { pageFixture } from "../fixtures/pageFixture";
import loginData from "../helper/util/test-data/loginData.json";

setDefaultTimeout(10*1000);



Given('User navigated to the application', async function () {

await pageFixture.page .goto(process.env.BASEURL);
pageFixture.logger.info("User navigated to the application");//logger-il log cheyyunnu. log file-il log aayirikkum.

});


Given('User enter the username as {string}', async function (username) {

    await pageFixture.page.locator("//input[@id='user-name']").fill(username);
    pageFixture.logger.info("User entered the username");
});

Given('User enter the password as {string}', async function (password) {

    await pageFixture.page.locator("//input[@id='password']").fill(password);
    pageFixture.logger.info("User entered the password");
});

When('User click on the login button', async function () {

    await pageFixture.page.locator("//input[@id='login-button']").click();
    pageFixture.logger.info("User clicked on the login button");
});
       
    
Then('Login should be success', async function () {

    const productText = await pageFixture.page.locator("//span[@data-test='title']");
    await expect(productText).toBeVisible();
    await expect(productText).toHaveText("Products");

});
             
When('Login should fail', async function () {

    const errorText = await pageFixture.page.locator("//h3[@data-test='error']");
    console.log(errorText);
    await expect(errorText).toBeVisible();

});


//-------------------------

Given('the user enters a valid username', async function () {
        const validUsername = loginData.credentials.validUsername;
        await pageFixture.page.locator("//input[@id='user-name']").fill(validUsername);   
           
         });
       
Given('the user enters an invalid username', async function () {
           const invalidUsername = loginData.credentials.invalidUsername;
           await pageFixture.page.locator("//input[@id='user-name']").fill(invalidUsername);
         });

Given('the user enters a valid password', async function () {
           const validPassword = loginData.credentials.validPassword;
           await pageFixture.page.locator("//input[@id='password']").fill(validPassword);
         });

Given('the user enters an invalid password', async function () {
           const invalidPassword = loginData.credentials.invalidPassword;
           await pageFixture.page.locator("//input[@id='password']").fill(invalidPassword);
         });
     
Then('the passwordRequired error message should be displayed', async function () {
    await expect(pageFixture.page.locator("//h3[@data-test='error']"))
        .toContainText(loginData.messages.passwordRequired);        
         });
             
Then('the usernameRequired error message should be displayed', async function () {
    await expect(pageFixture.page.locator("//h3[@data-test='error']"))
        .toContainText(loginData.messages.usernameRequired);;
         });

Then('the usernamePasswordMismatch error message should be displayed', async function () {
    await expect(pageFixture.page.locator("//h3[@data-test='error']"))
        .toContainText(loginData.messages.usernamePasswordMismatch);
           
         });