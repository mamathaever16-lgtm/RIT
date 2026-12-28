
const { test, expect } = require('@playwright/test');
const LoginPage = require('../Pages/LoginPage.js');
const PimPage = require('../Pages/PimPage.js');
const AddPage = require("../Pages/AddPage.js");

test('Verify OrangeHRM Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateHrmLoginPage();
    await loginPage.login('Admin', 'admin123');
    await expect(loginPage.dashBoard).toBeVisible();
});


test('Verify PIM Employee Search', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const pimPage = new PimPage(page);
    await loginPage.navigateHrmLoginPage();
    await loginPage.login('Admin', 'admin123');
    await pimPage.clickPimDetails();
    await pimPage.enterEmpName('John');
    await pimPage.enterEmpId('1234');
    await pimPage.selectEmpStatus();
    await pimPage.enterSupervisorName('Peter');
    await pimPage.selectJobTitle();
    await pimPage.clickSearch();

    await expect(page.locator('.oxd-table')).toBeVisible();
});


test('Include Employee Datas', async({page})=>{

 let loginPage=new LoginPage(page)
    await loginPage.navigateHrmLoginPage();
    await loginPage.login("Admin","admin123");
    await page.getByRole("link", { name: "PIM" }).click();

    const add=new AddPage(page)

    await add.clickAddBtn()
    await add.placeFullName("Ram")
    await add.placeMidName('R')
    await add.placeLastName("Mohan")
    await add.placeEmpId("ES5005")
    await add.clickSaveBtn()

})