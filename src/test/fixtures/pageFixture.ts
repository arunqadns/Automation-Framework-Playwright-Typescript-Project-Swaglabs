import { Page } from "@playwright/test";
import { Logger } from "winston";
import Assert from "../helper/wrapper/assert";
import InventoryPage from "../pages/inventoryPage";

export const pageFixture = {
page: undefined as Page,
logger: undefined as Logger,

//assert: undefined as Assert
assert: undefined as Assert,


//Pages
inventoryPage: undefined as InventoryPage,


} 

//----------------------This is a page fixture file. We are creating a page object here and exporting it to be used in other files.------------------

