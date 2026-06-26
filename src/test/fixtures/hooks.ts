import {BeforeAll, AfterAll, Before, After } from "@cucumber/cucumber";
import { Browser, BrowserContext } from "@playwright/test";
import { pageFixture } from "./pageFixture";
import { invokeBrowser } from "../helper/browsers/browserManager";
import { getEnv } from "../helper/env/env";
import { options } from "../helper/util/logger";
import { createLogger } from "winston";
import Assert from "../helper/wrapper/assert";
import InventoryPage from "../pages/inventoryPage";
let browser: Browser;
let context: BrowserContext;

// once before all scenarios .------------------

BeforeAll (async function () {

//thazhe kaanunnath browser invoke cheyyunnath hard coded.
//browser =await chromium. launch({ headless: false });//Chrome browser open ചെയ്യുന്നു
//const page = await browser. newPage();// new tab thurakkan.
//pageFixture.page = page;//undakkiya page → pageFixture il store cheyyunnu.in all step files-we can access by pageFixture.page  access cheyyam.

getEnv();//env file-il ninn environment variables load cheyyunnath.
browser = await invokeBrowser();//invokeBrowser function call cheyyunnath browser launch cheyyunnath. Browser type env file-il ninn varum.


});

Before (async function ({pickle}) {
//this for create logger name for each scenario. 
const scenarioName = pickle.name+pickle.id;//scenario name and id combine cheyyunnath unique name create cheyyunnath.
context=await browser.newContext();//oru puthiya browser context undaakkunnu.
//Context ennal — cookies, localStorage, sessions ellam separate aayirikkunna oru environment
const page = await context.newPage(); //browser-il oru puthiya tab thurakkunnu.
pageFixture.page = page; //undakkiya page → pageFixture il store cheyyunnu.
// in all step files-we can access by pageFixture.page  access cheyyam.

// Initialize Assert here
pageFixture.assert = new Assert(page);

//All new pages should be initialized here in Before hook.-------------
pageFixture.inventoryPage = new InventoryPage(page);

//-------------logger setup-----------------
pageFixture.logger =  createLogger(options(scenarioName));//logger create cheyyunnath. options function-il scenario name pass cheyyunnu. athil ninn logger setup return cheyyunnu. athu pageFixture.logger-il store cheyyunnu. in all step files-we can access by pageFixture.logger  access cheyyam.
});

After (async function ({pickle,result}) {
//currently running scenario- details — name, tags, steps all details pickle object-il undu.
//  athil ninn name fetch cheyyunnu.

if(result.status==="FAILED"){//scenario fail aayal mathram screenshot edukkan.
    
        //screenshot edukkan vendi code ivide ezhutham.
const screenshot = await pageFixture.page.screenshot({path: "./test-results/screenshots/" + pickle.name + ".png"});//screenshot eduthittundu.
this.attach(screenshot, "image/png");//screenshot attach cheyyunnu cucumber report-il.
    }

await pageFixture.page.close();//oro scenario kazhinjappol page close cheyyunnu.
await context.close();//oro scenario kazhinjappol context close cheyyunnu.
//Context close cheyyunnathu - cookies, localStorage, sessions ellam clear cheyyunnu. 
//next scenario fresh environment-il start cheyyum.
});

// once after all scenarios .------------------
AfterAll (async function () {
await browser.close();
//-------close logger----------------
//pageFixture.logger.close();//logger close cheyyunnu. log file-il close aayirikkum. log file-il close aayal mathram log file-il log cheyyam. athu varunna error prevent cheyyunnu.
})

