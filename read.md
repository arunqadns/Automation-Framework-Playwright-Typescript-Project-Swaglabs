*Playwright BDD Automation Framework Features*

The framework includes everything required to start automation for a new project:

*Playwright with BDD (Feature Files & Step Definitions)
*Page Object Model (POM) design pattern
*Hooks implementation (Before/After Hooks)
*Page Fixture setup
*Parallel test execution
*Browser management (Chromium, Firefox, WebKit)
*Multiple environment configuration (Dev, QA, UAT, Production)
*Wrapper classes
*Playwright wrappers
*Assertion wrappers
*Test data management using JSON files
*Retry mechanism (automatically retries failed tests based on configured retry count)
*Automatic screenshot capture and attachment to the report on test failure
*Winston logger for detailed execution logs
*Auto re-run of failed tests (reruns only the tests that failed in the previous execution)
*HTML reporting with screenshots and logs
*Scalable and reusable framework structure for easy maintenance and future enhancements

This provides a solid, maintainable, and scalable foundation for automating any new project.




https://github.com/WasiqB/multiple-cucumber-html-reporter

ithu aanu ivde upayogikkunna report.ivde ithu engane set cheyyanam ennu vykthamayi nalkiyitund.

npm add multiple-cucumber-html-reporter --save-dev 


https://github.com/jprichardson/node-fs-extra/blob/HEAD/docs/emptyDir.md

ithil programaticaly folder create cheyyunathinu 

npm i fs-extra -D

---------
inventory pge (pom) undaki athaanau page object model vechu cheyyan udheshikunnath.
athinu productList.feature file undaki athinoru step definition filum undaki.
page classil elements um actions um matram
wraper-> assert il asser kal
wraper-> playwrightwrapper  il common actions 

iva ulkollichukondu venam ini chyyan..... to be continue.

Munpu paranja pole, oru puthiya Page class create cheytha shesham 3 step follow cheyyണam:

1. Page class file create cheyyuka (src/test/pages/yourPage.ts) — inventoryPage.ts pattern follow cheyyuka:

import { Page } from '@playwright/test';
import PlaywrightWrapper from '../helper/wrapper/playwrightWrappers';

export default class YourPage {
    private base: PlaywrightWrapper;
    constructor(private page: Page) {
        this.base = new PlaywrightWrapper(page);
    }
    private readonly locators = { /* ... */ }
    async someAction(): Promise<void> { /* ... */ }
}
2. pageFixture.ts-il register cheyyuka — ithanu mattu ella step definition file-ilum kittan vendi ulla key step:

// pageFixture.ts
import YourPage from "../pages/yourPage";

export const pageFixture = {
  page: undefined as Page,
  logger: undefined as Logger,
  yourPage: undefined as YourPage,
}
3. hooks.ts-le Before hook-il initialize cheyyuka (hooks.ts:31-nu sheshamulla line-il):

pageFixture.page = page;
pageFixture.yourPage = new YourPage(page);
Itu kazhinjal, ethu step definition file-ilum import { pageFixture } from "../fixtures/pageFixture" cheythu direct use cheyyam — new cheyyenda:

await pageFixture.yourPage.someAction();
Ee pattern (pageFixture singleton-il register cheyyunnath) anu ningalude project structure-inu fit aakunnath, oro step-ilum new ClassName(page) repeat cheyyenda varilla.

Venamenkil oru sample (e.g. CartPage) njan ippo create cheythu, pageFixture.ts and hooks.ts update cheyyam — angane real example kandal pattern clear aakum.


Page Object Model-le main principle ithanu: locators encapsulate cheyyണam, step definition-il locators directly use cheyyan padilla. Athinu pakaram:

Locators page class-inakathu thanne use cheyyണam
Step definition method calls mathram cheyyണam — e.g. await pageFixture.cartPage.navigateToCart();
/////////////////////////////////////////////////////


clone cheyyuka
npx playwright test

appol enthengilum kuzhappam undengil parayum..

node js > 20 version mathrame playwright support cheyyu.

npm install 

npx playwright install

//////////////////////////////////////////////////////
