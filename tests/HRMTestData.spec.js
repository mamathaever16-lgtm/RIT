const {test, expect} = require('@playwright/test');
const LoginPage = require('../Pages/LoginPage.js');
const testData = require('../TestData/testinput.json');

testData.forEach((data) => {

test(`login Multiple Input ${data.username}`, async ({ page }) => {

    let login = new LoginPage(page);

    await login.navigateHrmLoginPage();
    await login.enterUsername(data.username);
    await login.enterPassword(data.Password);
    await login.clickLoginBtn();

})


})
