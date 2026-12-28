class AddPage{
    constructor(page){
        this.page=page;
        this.addBtn=page.getByRole('button', { name: 'Add' });
        this.fullName=page.locator('//input[@name="firstName"]');
        this.midName=page.locator('//input[@name="middleName"]');
        this.lastName=page.locator('//input[@name="lastName"]');
        this.empId=page.locator("(//label[text()='Employee Id']/following::input)[1]");
        this.saveBtn=page.getByRole('button', { name: 'Save', exact: true });
    }
    async clickAddBtn(){
        await this.addBtn.click();
    }
    async placeFullName(name){
        await this.fullName.fill(name);
    }
    async placeMidName(name){
        await this.midName.fill(name);
    }
    async placeLastName(name){
        await this.lastName.fill(name);
    }
    async placeEmpId(id){
        await this.empId.fill(id);
    }
    async clickSaveBtn(){
        await this.saveBtn.click();
    }
}
module.exports=AddPage;