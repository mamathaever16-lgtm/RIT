const {test, expect} = require('@playwright/test');
const NaukriPage = require('../Pages/Naukripage.js');
const testData = require('../TestData/testinput.json');

testData.forEach((data) => {

test(`login Multiple Input ${data.username}`, async ({ page }) => {

    let login = new NaukriPage(page);

    await login.openWebPage();
    await login.clickLoginBtn();
    await login.validUserName(data.username);
    await login.validPassword(data.Password);
    await login.clickBtn();

})


})
