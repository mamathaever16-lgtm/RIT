const {test,chromium } = require('@playwright/test');
const LoginPage = require('../Pages/LoginPage.js');

describe('All Suite',function(){


    let browser;
    let page;
    let loginPage;

    this.timeout(30000)


    it('Test Case 1',async function(){

       
         await loginPage.login("Admin","admin123")

       
     })
    it('Test Case 2',async function(){

        await loginPage.dashboardIsVisible();

       
    })

    before('Open Chrome and goto URL',async function(){

       browser=await chromium.launch({headless:false})
       page = await browser.newPage();

        loginPage = new LoginPage(page);

        await loginPage.navigateHrmLoginPage();
       


    })
    after('Close Browser',async function(){
        
       await browser.close();


    })
    beforeEach('Before Test',function(){

        console.log('Take Screenshot Before it Execution')
    })

    afterEach('After Test',function(){

        console.log('Take Screenshot After it Execution')
    })



})