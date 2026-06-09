/**
 * OrangeHRM Vacancy Management Helper
 * Handles vacancy-related operations
 */

class VacancyManager {
  constructor(page) {
    this.page = page;
    this.baseURL = 'https://opensource-demo.orangehrmlive.com';
  }

  /**
   * Navigate to Recruitment module and open Vacancies
   */
  async navigateToVacancies() {
    const recruitmentLink = this.page.locator('link:has-text("Recruitment")');
    await recruitmentLink.click();
    await this.page.waitForURL('**/recruitment/viewCandidates', { timeout: 10000 });
    
    // Click Vacancies tab
    const vacanciesTab = this.page.locator('link:has-text("Vacancies")');
    await vacanciesTab.click();
    await this.page.waitForURL('**/recruitment/viewJobVacancy', { timeout: 10000 });
  }

  /**
   * Edit a specific vacancy by name
   * @param {string} vacancyName - Name of the vacancy to edit
   */
  async editVacancy(vacancyName) {
    // Find vacancy row and click edit button
    const vacancyRow = this.page.locator(`text=${vacancyName}`).first().locator('..').locator('..');
    const editButton = vacancyRow.locator('button').nth(1);
    await editButton.click();
    await this.page.waitForURL('**/addJobVacancy/**', { timeout: 10000 });
  }

  /**
   * Update the Hiring Manager for the current vacancy
   * @param {string} hiringManagerName - Name of the hiring manager
   */
  async updateHiringManager(hiringManagerName) {
    const hiringManagerInput = this.page.locator('input[placeholder="Type for hints..."]').first();
    
    // Clear and fill
    await hiringManagerInput.triple_click();
    await hiringManagerInput.fill(hiringManagerName);
    await this.page.waitForTimeout(500);
    
    // Select from dropdown
    const option = this.page.locator(`text=${hiringManagerName}`).first();
    await option.click();
  }

  /**
   * Save the vacancy changes
   */
  async saveVacancy() {
    const saveButton = this.page.locator('button:has-text("Save")').last();
    await saveButton.click();
    await this.page.waitForURL('**/viewJobVacancy', { timeout: 10000 });
  }

  /**
   * Complete workflow: Edit vacancy and update hiring manager
   * @param {string} vacancyName - Name of vacancy to edit
   * @param {string} hiringManagerName - New hiring manager name
   */
  async editAndUpdateHiringManager(vacancyName, hiringManagerName) {
    await this.navigateToVacancies();
    await this.editVacancy(vacancyName);
    await this.updateHiringManager(hiringManagerName);
    await this.saveVacancy();
  }
}

module.exports = VacancyManager;
