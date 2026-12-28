/*class LoginPage{

    constructor(page){

        this.page=page;
        this.userName = page.locator("//input[@name='username']")
        this.passWord = page.locator("//input[@type='password']")
        this.loginBtn = page.locator("//button[text()=' Login ']")
        this.dashBoard = page.locator("text()=['Dashboard']")

    }

   async navigateHrmLoginPage(){

       await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    }

    /*async enterUsername(name){

        //await page.locator("").fill(name)
       await this.userName.fill(name)

    }
    async enterPassword(password){

      await  this.passWord.fill(password)
    }
    async clickLoginBtn(){

       await this.loginBtn.click();
    }*/

    /*async login(username,password){

          await this.userName.fill(username)
          await this.passWord.fill(password);
          await this.loginBtn.click();
        
    }
    async dashBoardisVisible(){
        await this.dashBoard();
    }
}

module.exports=LoginPage*/


class LoginPage {

    constructor(page) {

        this.page = page;

        // Username textbox
        this.userName = page.locator("//input[@name='username']");

        // Password textbox
        this.passWord = page.locator("//input[@name='password']");

        // Login button
        this.loginBtn = page.locator("//button[@type='submit']");

        // Dashboard heading
        this.dashBoard = page.getByRole('heading', {
            name: 'Dashboard',
            exact: true
        });
    }

    // Navigate to OrangeHRM login page
    async navigateHrmLoginPage() {
        await this.page.goto(
            "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
        );
    }

    // Enter username and password and click Login
    async login(username, password) {

        await this.userName.fill(username);

        await this.passWord.fill(password);

        await this.loginBtn.click();
    }

    // Verify Dashboard is visible
    async dashboardIsVisible() {
    await this.page.locator('.oxd-topbar-header-breadcrumb')
        .waitFor({ state: 'visible' });

    return await this.dashBoard.isVisible();
    }
}

module.exports = LoginPage;
