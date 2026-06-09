/**
 * Vacancy Page Object Model
 * Handles vacancy operations - view, edit, and search vacancies
 */

class VacancyPage {
  constructor(page) {
    this.page = page;
    
    // Locators - Filter fields
    this.jobTitleFilter = page.locator('text="Job Title"').parent().parent().locator('role=button').first();
    this.vacancyFilter = page.locator('text="Vacancy"').parent().parent().locator('role=button').first();
    this.hiringManagerFilter = page.locator('text="Hiring Manager"').parent().parent().locator('role=button').first();
    this.statusFilter = page.locator('text="Status"').parent().parent().locator('role=button').first();
    
    // Locators - Action buttons
    this.resetButton = page.locator('button:has-text("Reset")');
    this.searchButton = page.locator('button:has-text("Search")');
    
    // Table locators
    this.vacancyTable = page.locator('table');
  }

  /**
   * Navigate to Vacancies page
   */
  async navigateToVacancies() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewJobVacancy');
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Click edit button for a specific vacancy by vacancy name
   * @param {string} vacancyName - Name of the vacancy to edit
   */
  async clickEditVacancy(vacancyName) {
    // Find the row containing the vacancy name and click the edit button
    const row = this.page.locator(`text="${vacancyName}"`).parent().parent();
    const editButton = row.locator('button').nth(1); // Second button is edit (first is delete)
    await editButton.click();
    await this.page.waitForURL('**/addJobVacancy/**', { timeout: 10000 });
  }

  /**
   * Verify vacancy exists in the table
   * @param {string} vacancyName - Name of the vacancy to verify
   */
  async verifyVacancyExists(vacancyName) {
    const vacancyCell = this.vacancyTable.locator(`text="${vacancyName}"`);
    await expect(vacancyCell).toBeVisible();
  }

  /**
   * Get hiring manager value for a specific vacancy
   * @param {string} vacancyName - Name of the vacancy
   * @returns {Promise<string>} - Hiring manager name
   */
  async getHiringManagerForVacancy(vacancyName) {
    const row = this.vacancyTable.locator(`text="${vacancyName}"`).parent().parent();
    const cells = row.locator('td');
    // Hiring Manager is typically the 4th column (0-indexed: 3)
    const hiringManagerCell = cells.nth(3);
    return await hiringManagerCell.textContent();
  }

  /**
   * Verify records count in the table
   * @param {number} count - Expected number of records
   */
  async verifyRecordCount(count) {
    const recordsFound = this.page.locator(`text="(${count}) Records Found"`);
    await expect(recordsFound).toBeVisible();
  }
}

module.exports = VacancyPage;
