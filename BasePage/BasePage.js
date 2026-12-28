const {chromium}= require ('@playwright/test')

class BasePage{
    constructor(page){
        this.page=page
    }
//1
async ChromeBrowser(){
    const browser= await chromium.launch({headless:false})
    const context= await browser.newContext()
    const page= await context.newPage()
}
//2
async CloseBrowser(){
    await this.page.close();
}
//3
async goto(url){
    await this.page.goto(url)
}
//4
async fillInput(locator, value){
    await this.page.fill(locator, value)
}
//5
async clickButton(){
    await this.page.click(locator).click()
}
//6
async pageTitle(){
 let pageTitle= await this.page.title()
 console.log(pageTitle)
}
//7
async pageurl(){
    let pageUrl= await this.page.url()
    console.log(pageUrl)
}
//8
async hover(locator){
 await this.page.locator(locator).hover()
}
//9
async doubleclick(locator){
    await this.page.locator(locator).dblclick()
}
//10
async dragAndDrop(src,des){
    await this.page.dragAndDrop(src,des)
}
//11
async displayed(locator){
    await this.page.locator(locator).isVisible()
}
//12
async visible(locator){
    await this.page.locator(locator).isVisible()
}
//13
async hasTitle(locator){
    await this.page.locator(locator).hasTitle()
}
//14
async wait(){
    await this.page.waitForTimeout(5000)
}
//15
    async acceptAlert(){
        await this.page.once("dialog",dialog => dialog.accept());
    }
 //16
    async dismissAlert(){
        await this.page.once("dialog",dialog => dialog.dismiss());
    }
 //17
    async expectVisible(locator){
        await expect.this.page.locator(locator).toBeVisible();
    }
//18
    async expectHidden(locator){
        await expect.this.page.locator(locator).toBeHidden();
    }
//19
    async expectText(locator){
        await expect.this.page.locator(locator).toHaveText(expectedText);
    }
//20
    async expectUrl(expectUrl){
        await expect.this.page.toHaveUrl(expectUrl);
    }
//21
    async expectTitle(expectedTitle){
        await expect.this.page.toHaveTitle(expectedTitle);
    }
//22
    async allText(locator){
        await this.page.locator(locator).allInnertexts();
    }
 //23
    async dropDownUsingValue(locator,value){
        await this.page.locator(locator).selectOption(value);
    }
//24
    async dropDownUsingLabel(locator,label){
        await this.page.locator(locator).selectOption({label});
    }
 //25
    async dropDownUsingIndex(locator,index){
        await this.page.locator(locator).selectOption({index});
    }
 //26
    async goBack(){
        await this.page.goBack();
    }
 //27
    async goforward(){
        await this.page.goForward();
    }
 //28
    async typeInput(locator,value){
        await this.page.locator(locator).type(value);
    }
//29
async screenshot(locator){
    await this.page.locator(locator).screenshot({path:'screenshot.png'})
}
//30
async getText(locator){
    let text= await this.page.locator(locator).textContent()
}
//31
async getAttribute(locator, attributeName){
    let attribute= await this.page.locator(locator).getAttribute(attributeName)
}
}
module.exports=BasePage;