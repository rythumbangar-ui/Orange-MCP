/**
 * Login Page Object Model
 * Handles login operations for OrangeHRM
 */

class LoginPage {
  constructor(page) {
    this.page = page;
    
    // Locators
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button:has-text("Login")');
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Enter username
   * @param {string} username - Username to enter
   */
  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  /**
   * Enter password
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    await this.loginButton.click();
    await this.page.waitForURL('**/dashboard/index', { timeout: 10000 });
  }

  /**
   * Perform login
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Verify login success by checking if dashboard page is loaded
   */
  async verifyLoginSuccess() {
    const heading = this.page.locator('heading:has-text("Dashboard")');
    await expect(heading).toBeVisible();
  }
}

module.exports = LoginPage;
