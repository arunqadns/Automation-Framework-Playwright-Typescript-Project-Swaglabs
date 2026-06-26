
import { Locator, Page } from '@playwright/test';
import PlaywrightWrapper from '../helper/wrapper/playwrightWrappers';


export default class InventoryPage {

    private base: PlaywrightWrapper;


    //Other Values like URL,
    readonly urlPartInventory = "/inventory.html";
    readonly urlPartCart = "/cart.html";


    constructor(private page: Page) { 
    this.base=new PlaywrightWrapper(page);

    }



    private readonly locators = {
    // Header
    appLogo:                  ".app_logo",
    pageTitle:                ".title",
    shoppingCartLink:         "[data-test='shopping-cart-link']",
    shoppingCartBadge:        "[data-test='shopping-cart-badge']",
 
    // Burger Menu
    burgerMenuButton:         "#react-burger-menu-btn",
    burgerMenuContainer:      ".bm-menu-wrap",
    burgerMenuCloseButton:    "#react-burger-cross-btn",
    allItemsLink:             "#inventory_sidebar_link",
    aboutLink:                "#about_sidebar_link",
    logoutLink:               "#logout_sidebar_link",
    resetAppStateLink:        "#reset_sidebar_link",
 
    // Sort
    sortDropdown:             "[data-test='product-sort-container']",
 
    // Inventory        
    inventoryContainer:       "[data-test='inventory-container']",
    inventoryList:            "[data-test='inventory-list']",
    inventoryItem:            ".inventory_item",
    inventoryItemName:        ".inventory_item_name",
    inventoryItemDesc:        ".inventory_item_desc",
    inventoryItemPrice:       ".inventory_item_price",
    inventoryItemImage:       ".inventory_item_img img",
 
    // Add to Cart / Remove buttons (dynamic by product name)
    addToCartButton:          (productName: string) =>
      `//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button[contains(@data-test,'add-to-cart')]`,
    removeButton:             (productName: string) =>
      `//div[text()='${productName}']/ancestor::div[@class='inventory_item']//button[contains(@data-test,'remove')]`,

    }

// ─── getter methods ──────────────────────────────────────────────────────────
// Assert cheyyenda element — getter venam
get cartBadge(): Locator {
  return this.page.locator(this.locators.shoppingCartBadge);
}

get burgerMenu(): Locator {
  return this.page.locator(this.locators.burgerMenuContainer);
}
 
  // ─── Burger Menu Actions ───────────────────────────────────────────────────
 
  async openBurgerMenu(): Promise<void> {
    await this.base.waitAndClick(this.locators.burgerMenuButton);
  }
 
  async closeBurgerMenu(): Promise<void> {
    await this.base.waitAndClick(this.locators.burgerMenuCloseButton);
  }
 
  async clickAllItems(): Promise<void> {
    await this.openBurgerMenu();
    await this.base.waitAndClick(this.locators.allItemsLink);
  }
 
  async clickAbout(): Promise<void> {
    await this.openBurgerMenu();
    await this.base.waitAndClick(this.locators.aboutLink);
  }
 
  async logout(): Promise<void> {
    await this.base.waitAndClick(this.locators.logoutLink);
  }
 
  async resetAppState(): Promise<void> {
    await this.openBurgerMenu();
    await this.base.waitAndClick(this.locators.resetAppStateLink);
  }
  
  async clickCartIcon(): Promise<void> {
    await this.base.waitAndClick(this.locators.shoppingCartLink);
  }
 
  // ─── Sort Actions ──────────────────────────────────────────────────────────
 
  async sortByNameAZ(): Promise<void> {
    await this.page.locator(this.locators.sortDropdown).selectOption("az");
  }
 
  async sortByNameZA(): Promise<void> {
    await this.page.locator(this.locators.sortDropdown).selectOption("za");
  }
 
  async sortByPriceLowToHigh(): Promise<void> {
    await this.page.locator(this.locators.sortDropdown).selectOption("lohi");
  }
 
  async sortByPriceHighToLow(): Promise<void> {
    await this.page.locator(this.locators.sortDropdown).selectOption("hilo");
  }
 
  // ─── Cart Actions ──────────────────────────────────────────────────────────
  async addProductToCart(productName: string): Promise<void> {
    await this.base.waitAndClick(this.locators.addToCartButton(productName));
  }
 
  async removeProductFromCart(productName: string): Promise<void> {
    await this.base.waitAndClick(this.locators.removeButton(productName));
  }
 
  async navigateToCart(): Promise<void> {
    await this.base.waitAndClick(this.locators.shoppingCartLink);
  }
 
  async addMultipleProductsToCart(productNames: string[]): Promise<void> {
    for (const product of productNames) {
      await this.addProductToCart(product);
    }
  }

async getPageTitle(): Promise<string | null> {
    return await this.page.locator(this.locators.pageTitle).textContent();
}

async isInventoryContainerVisible(): Promise<boolean> {
    return await this.page.locator(this.locators.inventoryContainer).isVisible();
}

/*
// getter upayogikumbol ithu venda
async isBurgerMenuVisible(): Promise<boolean> {
    return await this.page.locator(this.locators.burgerMenuContainer).isVisible();
}
*/
/*
// getter upayogikumbol ithu venda
async isBurgerMenuHidden(): Promise<boolean> {
    return await this.page.locator(this.locators.burgerMenuContainer).isHidden();
}
*/
async clickLogOut(): Promise<void> {
   await this.page.locator(this.locators.logoutLink).click();
}
    }


