import { Page, expect,Locator } from '@playwright/test';
export default class Assert {

    constructor(private page: Page) {      
     }
    async assertTitle(title: string) {
        await expect(this.page).toHaveTitle(title);
    }

    async assertTitleContains(title: string) {
        const pageTitle = await this.page.title();
        expect(pageTitle).toContain(title);
    }

    async assertURL(url: string) {
        await expect(this.page).toHaveURL(url);
    }

    async assertURLContains(title: string) {
        const pageURL = this.page.url();
        expect(pageURL).toContain(title);
    }

        async assertElementVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }

        async assertElementHidden(locator: Locator) {
        await expect(locator).toBeHidden();
    }



}