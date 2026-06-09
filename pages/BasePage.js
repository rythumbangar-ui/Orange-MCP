/**
 * Base Page Object Model
 * Common functionality for all page objects
 */

class BasePage {
  constructor(page) {
    this.page = page;
    this.baseURL = 'https://opensource-demo.orangehrmlive.com';
  }

  /**
   * Navigate to a specific URL
   * @param {string} url - URL path to navigate to
   */
  async navigateTo(url) {
    await this.page.goto(`${this.baseURL}${url}`);
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Wait for an element to be visible
   * @param {string} selector - Element selector
   * @param {number} timeout - Wait timeout in milliseconds
   */
  async waitForElement(selector, timeout = 10000) {
    await this.page.locator(selector).waitFor({ state: 'visible', timeout });
  }

  /**
   * Check if element exists and is visible
   * @param {string} selector - Element selector
   * @returns {Promise<boolean>}
   */
  async isElementVisible(selector) {
    return await this.page.locator(selector).isVisible();
  }

  /**
   * Get text content of an element
   * @param {string} selector - Element selector
   * @returns {Promise<string>}
   */
  async getText(selector) {
    return await this.page.locator(selector).textContent();
  }

  /**
   * Click an element
   * @param {string} selector - Element selector
   */
  async click(selector) {
    await this.page.locator(selector).click();
  }

  /**
   * Fill input field
   * @param {string} selector - Element selector
   * @param {string} value - Value to fill
   */
  async fillInput(selector, value) {
    await this.page.locator(selector).fill(value);
  }

  /**
   * Get input value
   * @param {string} selector - Element selector
   * @returns {Promise<string>}
   */
  async getInputValue(selector) {
    return await this.page.locator(selector).inputValue();
  }

  /**
   * Select option from dropdown
   * @param {string} dropdownSelector - Dropdown selector
   * @param {string} optionText - Option text to select
   */
  async selectDropdownOption(dropdownSelector, optionText) {
    await this.click(dropdownSelector);
    const option = this.page.locator(`text="${optionText}"`).first();
    await option.click();
  }

  /**
   * Wait for navigation to URL
   * @param {string} urlPattern - URL pattern to wait for
   * @param {number} timeout - Wait timeout
   */
  async waitForNavigation(urlPattern, timeout = 10000) {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  /**
   * Take screenshot
   * @param {string} filename - Filename for screenshot
   */
  async takeScreenshot(filename) {
    await this.page.screenshot({ path: `./screenshots/${filename}.png` });
  }

  /**
   * Wait for loading spinner to disappear
   */
  async waitForLoadingComplete() {
    await this.page.waitForTimeout(500); // Small delay
    const loadingSpinner = this.page.locator('[data-testid="spinner"]');
    if (await loadingSpinner.isVisible()) {
      await loadingSpinner.waitFor({ state: 'hidden', timeout: 10000 });
    }
  }

  /**
   * Get current URL
   * @returns {Promise<string>}
   */
  async getCurrentURL() {
    return this.page.url();
  }

  /**
   * Verify page title
   * @param {string} title - Expected page title
   */
  async verifyPageTitle(title) {
    const pageTitle = await this.page.title();
    if (pageTitle !== title) {
      throw new Error(`Expected title "${title}" but got "${pageTitle}"`);
    }
  }

  /**
   * Close page
   */
  async close() {
    await this.page.close();
  }
}

module.exports = BasePage;
