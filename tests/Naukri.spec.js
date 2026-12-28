const{test,expect}=require('@playwright/test')
const HomePage=require('../naukri/loginpage.js')
const multipleTest=require('../Testdata/testdatanaukri.json')

multipleTest.forEach((assign)=>{
    
    test(`multiple signin with values ${assign.username}`,async({page})=>{
        let signin=new HomePage(page)
        await signin. openWebPage()
        await signin.clickLoginBtn()
        await signin.validUserName(assign.username)
        await signin.validPassword(assign.password)
        await signin.clickBtn()  
    })
 })