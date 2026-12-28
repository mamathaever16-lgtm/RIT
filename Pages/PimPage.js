class PimPage {

    constructor(page) {

        this.page = page;

        // PIM menu
        this.pimMenu = page.getByText('PIM', { exact: true });

        // Employee Name
       this.empName = page.getByPlaceholder('Type for hints...').first();

        // Employee ID
        this.empId = page.locator(
            "(//label[text()='Employee Id']/following::input)[1]"
        );

        // Employment Status dropdown
        this.empStatus = page.locator(
            "(//div[contains(@class,'oxd-select-text')])[1]"
        );

        // Current Employees Only option
        this.empStatusValue = page.getByText(
            'Current Employees Only',
            { exact: true }
        );

        // Include dropdown
        this.include = page.locator(
            "(//div[contains(@class,'oxd-select-text')])[2]"
        );

        // Supervisor Name
        this.supervisorName = page.locator(
            "(//input[@placeholder='Type for hints...'])[2]"
        );

        // Job Title dropdown
        this.jobTitle = page.locator(
            "(//div[contains(@class,'oxd-select-text')])[3]"
        );

        // QA Engineer option
        this.jobTitleValue = page.getByText(
            'QA Engineer',
            { exact: true }
        );

        // Search button
        this.searchBtn = page.getByRole(
            'button',
            { name: 'Search' }
        );

        // Reset button
        this.resetBtn = page.getByRole(
            'button',
            { name: 'Reset' }
        );
    }

    // Click PIM menu
    async clickPimDetails() {
        await this.pimMenu.click();
    }

    // Enter employee name
    async enterEmpName(empName) {
        await this.empName.fill(empName);
    }

    // Enter employee ID
    async enterEmpId(empId) {
        await this.empId.fill(empId);
    }

    // Select employment status
    async selectEmpStatus() {
        await this.empStatus.click();
        await this.empStatusValue.click();
    }

    // Select Include option
    async selectInclude(option) {
        await this.include.click();
        await this.page.getByText(option, { exact: true }).click();
    }

    // Enter supervisor name
    async enterSupervisorName(supervisorName) {
        await this.supervisorName.fill(supervisorName);
    }

    // Select job title
    async selectJobTitle() {
        await this.jobTitle.click();
        await this.jobTitleValue
    }

    // Click Search
    async clickSearch() {
        await this.searchBtn.click();
    }

    // Click Reset
    async clickReset() {
        await this.resetBtn.click();
    }
}

module.exports = PimPage;
