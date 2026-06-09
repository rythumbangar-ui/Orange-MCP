/**
 * Edit Vacancy Page Object Model
 * Handles editing vacancy details
 */

class EditVacancyPage {
  constructor(page) {
    this.page = page;
    
    // Locators
    this.vacancyNameInput = page.locator('input').filter({ has: page.locator('text="Vacancy Name"').locator('..') }).first();
    this.jobTitleDropdown = page.locator('text="Job Title"').parent().parent().locator('role=button').first();
    this.hiringManagerInput = page.locator('input[placeholder="Type for hints..."]').filter({ 
      has: page.locator('text="Hiring Manager"').locator('..') 
    }).first();
    this.numberOfPositionsInput = page.locator('input').filter({ 
      has: page.locator('text="Number of Positions"').locator('..') 
    }).first();
    this.activeCheckbox = page.locator('input[type="checkbox"]').filter({ 
      has: page.locator('text="Active"').locator('..') 
    }).first();
    this.publishCheckbox = page.locator('input[type="checkbox"]').filter({ 
      has: page.locator('text="Publish in RSS Feed"').locator('..') 
    }).first();
    
    // Buttons
    this.saveButton = page.locator('button:has-text("Save")');
    this.cancelButton = page.locator('button:has-text("Cancel")');
    
    // Dropdown for hiring manager
    this.hiringManagerOption = (name) => page.locator(`text="${name}"`).first();
  }

  /**
   * Get the vacancy name value
   */
  async getVacancyName() {
    return await this.vacancyNameInput.inputValue();
  }

  /**
   * Get the job title value
   */
  async getJobTitle() {
    return await this.jobTitleDropdown.textContent();
  }

  /**
   * Get the hiring manager value
   */
  async getHiringManager() {
    return await this.hiringManagerInput.inputValue();
  }

  /**
   * Clear and set hiring manager
   * @param {string} hiringManagerName - Name of the hiring manager
   */
  async setHiringManager(hiringManagerName) {
    await this.hiringManagerInput.fill('');
    await this.hiringManagerInput.fill(hiringManagerName);
    await this.page.waitForTimeout(500); // Wait for dropdown to load
    
    // Click on the first matching option
    const option = this.page.locator(`text="${hiringManagerName}"`).first();
    await option.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get the number of positions value
   */
  async getNumberOfPositions() {
    return await this.numberOfPositionsInput.inputValue();
  }

  /**
   * Check if Active checkbox is checked
   */
  async isActiveCheckboxChecked() {
    return await this.activeCheckbox.isChecked();
  }

  /**
   * Check if Publish checkbox is checked
   */
  async isPublishCheckboxChecked() {
    return await this.publishCheckbox.isChecked();
  }

  /**
   * Click Save button
   */
  async clickSaveButton() {
    await this.saveButton.click();
    await this.page.waitForURL('**/viewJobVacancy', { timeout: 10000 });
  }

  /**
   * Click Cancel button
   */
  async clickCancelButton() {
    await this.cancelButton.click();
    await this.page.waitForURL('**/viewJobVacancy', { timeout: 10000 });
  }

  /**
   * Verify page heading
   */
  async verifyEditVacancyPageLoaded() {
    const heading = this.page.locator('heading:has-text("Edit Vacancy")');
    await expect(heading).toBeVisible();
  }

  /**
   * Save the vacancy with updated hiring manager
   * @param {string} hiringManagerName - New hiring manager name
   */
  async updateHiringManagerAndSave(hiringManagerName) {
    await this.setHiringManager(hiringManagerName);
    await this.clickSaveButton();
  }
}

module.exports = EditVacancyPage;
