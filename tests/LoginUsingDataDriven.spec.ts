import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { MyAccountPage } from '../pages/MyAccountPage';
import { TestConfig } from '../test.config';
import { HomePage } from '../pages/HomePage';
import { DataProvider } from '../utils/dataProvider';

//load data from JSOn
const jsonPath="data/logindata.json";
const jsonTestData=DataProvider.getTestDataFromJson(jsonPath);

for(const data of jsonTestData)
{

test(`Login Test with JSON Data: ${data.testName} @regression @smoke`, async({page})=>{

        const config = new TestConfig(); // create instance
        await page.goto(config.appurl);    // getting appURL from test.config.ts file

        const homePage = new HomePage(page);
        await homePage.clickMyAccountLink()
        await homePage.clickLoginLink()

        const loginPage = new LoginPage(page);

        await loginPage.login(data.email, data.password);
        const myAccountPage=new MyAccountPage(page);
            const isLoggedIn=await myAccountPage.isMyAccountPageExists();
            expect(isLoggedIn).toBeTruthy();
            await page.waitForTimeout(5000)

})



}

