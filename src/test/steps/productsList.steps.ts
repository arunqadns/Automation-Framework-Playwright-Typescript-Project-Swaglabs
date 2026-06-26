import { Then, When } from "@cucumber/cucumber";
import { pageFixture } from "../fixtures/pageFixture";


Then('the inventory page should be displayed', async function () {

  //  await pageFixture.inventoryPage.isInventoryContainerVisible();
  await pageFixture.assert.assertURLContains(pageFixture.inventoryPage.urlPartInventory);
});


When('User clicks on the shopping cart icon', async function () {
  await pageFixture.inventoryPage.clickCartIcon();
});


Then('the user should be navigated to the cart page', async function () {
  await pageFixture.assert.assertURLContains(pageFixture.inventoryPage.urlPartCart);

});

//------------

When('User clicks on the burger menu button', async function () {
  await pageFixture.inventoryPage.openBurgerMenu();
});

Then('the burger menu should be displayed', async function () {
  // Write code here that turns the phrase above into concrete actions
 //  await pageFixture.inventoryPage.isBurgerMenuVisible();

  await pageFixture.assert.assertElementVisible(pageFixture.inventoryPage.burgerMenu);



});

When('User clicks on the close button', async function () {
  // Write code here that turns the phrase above into concrete actions
  await pageFixture.inventoryPage.closeBurgerMenu();
});

Then('the burger menu should be closed', async function () {
  // Write code here that turns the phrase above into concrete actions
//  await pageFixture.inventoryPage.isBurgerMenuHidden();     // getter upayogikumbol ithu venda

  await pageFixture.assert.assertElementHidden(pageFixture.inventoryPage.burgerMenu);
});

//----

When('User clicks on the logout link', async function () {
  await pageFixture.inventoryPage.logout();
});


Then('the user should be navigated to the login page', async function () {
  await pageFixture.assert.assertURLContains('saucedemo.com/');
});

