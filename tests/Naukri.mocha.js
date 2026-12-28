const { chromium } = require('@playwright/test')
const xlsx = require('xlsx')
const NaukriPage = require('../Pages/Naukripage.js');

describe('TC_001 Naukri data-driven using excel',function (){
    let loginPage;
    let browser;
    let page;
    this.timeout(30000) 
    const workbook = xlsx.readFile('D:\\Backup\\Desktop\\RIT\\TestData\\DEC report.xlsx')
    const sheet = workbook.Sheets['Sheet1']
    const data = xlsx.utils.sheet_to_json(sheet);

    before ('TC_002 To open browser and navigate to Naukri page',async function(){
        browser= await chromium.launch({headless:false});
        page = await browser.newPage(); 
        loginPage = new NaukriPage(page);
    })
    beforeEach('TC_003 To Login page',async function(){
        await loginPage.openWebPage();
        await loginPage.clickLoginBtn();
    })
    data.forEach((user) => {
        it(`TC_004 To enter userDetails ${user.userName}`,async function(){
                await loginPage.validUserName(user.userName)
                await loginPage.validPassword(user.passWord)
                await loginPage.clickBtn()
            })
    })
    afterEach('TC_005',function(){
        console.log("Login success")
    })
    after('TC_006',async function(){
        await browser.close();
    })
})
