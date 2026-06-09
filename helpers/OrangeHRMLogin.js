/**
 * OrangeHRM Login Helper
 * Handles login for automated tests
 */

class OrangeHRMLogin {
  constructor(page) {
    this.page = page;
    this.baseURL = 'https://opensource-demo.orangehrmlive.com';
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin() {
    await this.page.goto(`${this.baseURL}/web/index.php/auth/login`);
  }

  /**
   * Login to OrangeHRM
   * @param {string} username - Login username
   * @param {string} password - Login password
   */
  async login(username, password) {
    await this.navigateToLogin();
    
    // Enter credentials
    await this.page.locator('input[placeholder="Username"]').fill(username);
    await this.page.locator('input[placeholder="Password"]').fill(password);
    
    // Click login
    await this.page.locator('button:has-text("Login")').click();
    
    // Wait for dashboard
    await this.page.waitForURL('**/dashboard/index', { timeout: 10000 });
  }
}

module.exports = OrangeHRMLogin;
