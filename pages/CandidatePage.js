/**
 * Candidate Page Object Model
 * Handles candidate operations - view and search candidates
 */

class CandidatePage {
  constructor(page) {
    this.page = page;
    
    // Locators - Filter fields
    this.jobTitleFilter = page.locator('text="Job Title"').parent().parent().locator('role=button').first();
    this.vacancyFilter = page.locator('text="Vacancy"').parent().parent().locator('role=button').first();
    this.hiringManagerFilter = page.locator('text="Hiring Manager"').parent().parent().locator('role=button').first();
    this.statusFilter = page.locator('text="Status"').parent().parent().locator('role=button').first();
    this.candidateNameInput = page.locator('input[placeholder="Type for hints..."]').first();
    this.keywordsInput = page.locator('input[placeholder="Enter comma seperated words..."]').first();
    
    // Locators - Action buttons
    this.resetButton = page.locator('button:has-text("Reset")');
    this.searchButton = page.locator('button:has-text("Search")');
    this.addButton = page.locator('button:has-text("Add")').first();
    
    // Table locators
    this.candidateTable = page.locator('table');
  }

  /**
   * Navigate to Candidates page
   */
  async navigateToCandidates() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates');
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Click Add button to create new candidate
   */
  async clickAddButton() {
    await this.addButton.click();
    await this.page.waitForURL('**/addCandidate', { timeout: 10000 });
  }

  /**
   * Search for candidate by name
   * @param {string} candidateName - Name of the candidate to search
   */
  async searchCandidate(candidateName) {
    await this.candidateNameInput.fill(candidateName);
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verify candidate exists in the table
   * @param {string} candidateName - Name of the candidate to verify
   */
  async verifyCandidateExists(candidateName) {
    const candidateCell = this.candidateTable.locator(`text="${candidateName}"`);
    await expect(candidateCell).toBeVisible();
  }

  /**
   * Get candidate status
   * @param {string} candidateName - Name of the candidate
   * @returns {Promise<string>} - Candidate status
   */
  async getCandidateStatus(candidateName) {
    const row = this.candidateTable.locator(`text="${candidateName}"`).parent().parent();
    const cells = row.locator('td');
    // Status is typically a column in the table
    const statusCell = cells.locator('text=/Application Initiated|Shortlisted|Rejected/');
    return await statusCell.textContent();
  }

  /**
   * Click on candidate to view details
   * @param {string} candidateName - Name of the candidate
   */
  async clickCandidate(candidateName) {
    const candidateLink = this.candidateTable.locator(`text="${candidateName}"`);
    await candidateLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Reset search filters
   */
  async resetFilters() {
    await this.resetButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verify records count
   * @param {number} count - Expected number of records
   */
  async verifyRecordCount(count) {
    const recordsFound = this.page.locator(`text="(${count}) Records Found"`);
    await expect(recordsFound).toBeVisible();
  }
}

module.exports = CandidatePage;
