/**
 * Recruitment Page Object Model
 * Handles navigation and common operations in the Recruitment module
 */

class RecruitmentPage {
  constructor(page) {
    this.page = page;
    
    // Locators
    this.recruitmentModuleLink = page.locator('a[href*="/recruitment/viewRecruitmentModule"]');
    this.candidatesTab = page.locator('a[href="#"]:has-text("Candidates")');
    this.vacanciesTab = page.locator('a[href="#"]:has-text("Vacancies")');
    this.addButton = page.locator('button:has-text("Add")').first();
  }

  /**
   * Navigate to Recruitment module
   */
  async navigateToRecruitmentModule() {
    await this.recruitmentModuleLink.click();
    await this.page.waitForURL('**/recruitment/viewCandidates', { timeout: 10000 });
  }

  /**
   * Click on Candidates tab
   */
  async clickCandidatesTab() {
    await this.candidatesTab.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click on Vacancies tab
   */
  async clickVacanciesTab() {
    await this.vacanciesTab.click();
    await this.page.waitForURL('**/recruitment/viewJobVacancy', { timeout: 10000 });
  }

  /**
   * Click Add button to create new record
   */
  async clickAddButton() {
    await this.addButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verify Recruitment page is loaded
   */
  async verifyRecruitmentPageLoaded() {
    const heading = this.page.locator('heading:has-text("Recruitment")');
    await expect(heading).toBeVisible();
  }
}

module.exports = RecruitmentPage;
