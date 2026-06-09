/**
 * Add Candidate Page Object Model
 * Handles adding new candidates
 */

class AddCandidatePage {
  constructor(page) {
    this.page = page;
    
    // Locators - Personal Information
    this.firstNameInput = page.locator('input[placeholder="First Name"]');
    this.middleNameInput = page.locator('input[placeholder="Middle Name"]');
    this.lastNameInput = page.locator('input[placeholder="Last Name"]');
    
    // Locators - Vacancy and Email
    this.vacancyDropdown = page.locator('text="Vacancy"').parent().parent().locator('role=button').first();
    this.emailInput = page.locator('input[type="email"]');
    this.contactNumberInput = page.locator('input[placeholder="Type here"]').filter({ 
      has: page.locator('text="Contact Number"').locator('..') 
    }).first();
    
    // Locators - Resume and Keywords
    this.keywordsInput = page.locator('input[placeholder="Enter comma seperated words..."]');
    this.dateOfApplicationInput = page.locator('input[placeholder="yyyy-dd-mm"]');
    
    // Locators - Notes and Consent
    this.notesInput = page.locator('textarea[placeholder="Type here"]');
    this.consentCheckbox = page.locator('input[type="checkbox"]').filter({ 
      has: page.locator('text="Consent to keep data"').locator('..') 
    }).first();
    
    // Buttons
    this.saveButton = page.locator('button:has-text("Save")');
    this.cancelButton = page.locator('button:has-text("Cancel")');
  }

  /**
   * Enter First Name
   * @param {string} firstName - First name of candidate
   */
  async enterFirstName(firstName) {
    await this.firstNameInput.fill(firstName);
  }

  /**
   * Enter Middle Name
   * @param {string} middleName - Middle name of candidate
   */
  async enterMiddleName(middleName) {
    await this.middleNameInput.fill(middleName);
  }

  /**
   * Enter Last Name
   * @param {string} lastName - Last name of candidate
   */
  async enterLastName(lastName) {
    await this.lastNameInput.fill(lastName);
  }

  /**
   * Select vacancy from dropdown
   * @param {string} vacancyName - Name of the vacancy
   */
  async selectVacancy(vacancyName) {
    await this.vacancyDropdown.click();
    const option = this.page.locator(`text="${vacancyName}"`).first();
    await option.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Enter Email
   * @param {string} email - Email address
   */
  async enterEmail(email) {
    await this.emailInput.fill(email);
  }

  /**
   * Enter Contact Number
   * @param {string} contactNumber - Contact number
   */
  async enterContactNumber(contactNumber) {
    await this.contactNumberInput.fill(contactNumber);
  }

  /**
   * Enter Keywords
   * @param {string} keywords - Keywords (comma-separated)
   */
  async enterKeywords(keywords) {
    await this.keywordsInput.fill(keywords);
  }

  /**
   * Enter Date of Application
   * @param {string} date - Date in format yyyy-mm-dd
   */
  async enterDateOfApplication(date) {
    await this.dateOfApplicationInput.fill(date);
  }

  /**
   * Enter Notes
   * @param {string} notes - Notes for candidate
   */
  async enterNotes(notes) {
    await this.notesInput.fill(notes);
  }

  /**
   * Check or uncheck Consent to keep data
   * @param {boolean} isChecked - Whether to check or uncheck
   */
  async setConsentCheckbox(isChecked) {
    const isCurrentlyChecked = await this.consentCheckbox.isChecked();
    if (isCurrentlyChecked !== isChecked) {
      await this.consentCheckbox.click();
    }
  }

  /**
   * Fill in candidate details
   * @param {Object} candidateData - Object containing candidate information
   */
  async fillCandidateForm(candidateData) {
    const { firstName, lastName, email, vacancy, contactNumber, keywords, notes, consentToKeepData } = candidateData;
    
    if (firstName) await this.enterFirstName(firstName);
    if (lastName) await this.enterLastName(lastName);
    if (vacancy) await this.selectVacancy(vacancy);
    if (email) await this.enterEmail(email);
    if (contactNumber) await this.enterContactNumber(contactNumber);
    if (keywords) await this.enterKeywords(keywords);
    if (notes) await this.enterNotes(notes);
    if (consentToKeepData !== undefined) await this.setConsentCheckbox(consentToKeepData);
  }

  /**
   * Click Save button
   */
  async clickSaveButton() {
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click Cancel button
   */
  async clickCancelButton() {
    await this.cancelButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verify Add Candidate page is loaded
   */
  async verifyAddCandidatePageLoaded() {
    const heading = this.page.locator('heading:has-text("Add Candidate")');
    await expect(heading).toBeVisible();
  }

  /**
   * Add new candidate and save
   * @param {Object} candidateData - Candidate information
   */
  async addCandidate(candidateData) {
    await this.fillCandidateForm(candidateData);
    await this.clickSaveButton();
  }

  /**
   * Get first name value
   */
  async getFirstName() {
    return await this.firstNameInput.inputValue();
  }

  /**
   * Get last name value
   */
  async getLastName() {
    return await this.lastNameInput.inputValue();
  }

  /**
   * Get email value
   */
  async getEmail() {
    return await this.emailInput.inputValue();
  }
}

module.exports = AddCandidatePage;
