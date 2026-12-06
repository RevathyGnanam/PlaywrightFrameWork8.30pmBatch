import { Page, Locator } from "@playwright/test";

export class HomePage {
    private readonly page: Page;

    //Locators
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly txtSearchBox: Locator;
    private readonly btnSearch: Locator;

    //constructor
    constructor(page:Page) {
        this.page = page;
        this.lnkMyAccount =page.locator('span:has-text("My Account")');
         this.lnkRegister =page.locator('a:has-text("Register")');
         this.lnkLogin =page.locator('a:has-text("Login")');
         this.txtSearchBox =page.locator('input[placeholder="Search"]');
         this.btnSearch =page.locator("#search button[type='button']");
    }

        //action methods
        //click my account link
    async clickMyAccountLink() {
        try{
            await this.lnkMyAccount.click();
        } catch (error) {
            console.error("Error occurred while clicking My Account link:", error);
            throw error; // Rethrow the error to propagate it
        }
    }

         //click my register link
    async clickRegisterLink() {
        try{
            await this.lnkRegister.click();
        } catch (error) {
            console.error("Error occurred while clicking Register link:", error);
            throw error; // Rethrow the error to propagate it
        }
    }

         //click my login link
    async clickLoginLink() {
        try{
            await this.lnkLogin.click();
        } catch (error) {
            console.error("Error occurred while clicking Login link:", error);
            throw error; // Rethrow the error to propagate it
        }
    }

         //Enter product name in search box
    async enterProductName(productName: string) {
        try{
            await this.txtSearchBox.fill(productName);
        } catch (error) {
            console.error("Error occurred while entering product name:", error);
            throw error; // Rethrow the error to propagate it
        }
    }

         //Click search button
    async clickSearchButton() {
        try{
            await this.btnSearch.click();
        } catch (error) {
            console.error("Error occurred while clicking search button:", error);
            throw error; // Rethrow the error to propagate it
        }
    }

}
           




