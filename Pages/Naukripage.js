class NaukriPage{

    constructor(page){

        this.page=page;
        this.lgnBtn=page.locator('//a[@id="login_Layer"]')
        this.userName = page.locator('(//input[@type="text"])[1]')
        this.passWord = page.locator('//input[@aria-label="Password"]')
        this.loginBtn = page.locator('//button[@type="submit"]')
        
    }

   async openWebPage(){
       await this.page.goto("https://www.naukri.com/")
    }
    async clickLoginBtn(){
        await this.lgnBtn.click();
    }
    async validUserName(name){
       await this.userName.fill(name)

    }
    async validPassword(password){
      await  this.passWord.fill(password)
    }
    async clickBtn(){
       await this.loginBtn.click();
    }
}
module.exports = NaukriPage