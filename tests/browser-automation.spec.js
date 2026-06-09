/**
 * OrangeHRM Recruitment Workflow - Automated Test
 * This test performs the exact steps that were automated in the browser:
 * 1. Login with credentials (Admin/admin123)
 * 2. Navigate to Recruitment > Vacancies
 * 3. Edit "Junior Account Assistant" vacancy
 * 4. Update Hiring Manager to "Rahul Das"
 * 5. Navigate to Candidates tab
 */

const { test, expect } = require('@playwright/test');

test('OrangeHRM Recruitment Workflow - Manual Automation Steps', async ({ browser }) => {
  const page = await browser.newPage();

  try {
    // STEP 1: LOGIN
    console.log('STEP 1: Logging in to OrangeHRM');
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    // Enter username
    const usernameInput = page.locator('input[placeholder="Username"]');
    await usernameInput.fill('Admin');
    
    // Enter password
    const passwordInput = page.locator('input[placeholder="Password"]');
    await passwordInput.fill('admin123');
    
    // Click login button
    const loginButton = page.locator('button:has-text("Login")');
    await loginButton.click();
    
    // Wait for dashboard
    await page.waitForURL('**/dashboard/index', { timeout: 60000 });
    console.log('✓ Login successful');

    // STEP 2: NAVIGATE TO RECRUITMENT MODULE
    console.log('STEP 2: Navigating to Recruitment module');
    const recruitmentLink = page.getByText("Recruitment");
    await recruitmentLink.click();
    await page.waitForURL('**/recruitment/viewCandidates', { timeout: 10000 });
    console.log('✓ Recruitment module loaded');

    // STEP 3: NAVIGATE TO VACANCIES TAB
    console.log('STEP 3: Navigating to Vacancies tab');
    const vacanciesTab = page.getByText("Vacancies");
    await vacanciesTab.click();
    await page.waitForURL('**/recruitment/viewJobVacancy', { timeout: 10000 });
    console.log('✓ Vacancies page loaded');

    // STEP 4: CLICK EDIT ON JUNIOR ACCOUNT ASSISTANT VACANCY
    console.log('STEP 4: Opening Junior Account Assistant vacancy for editing');
    // Find the row with "Junior Account Assistant" and click edit button
    const vacancyRow = page.locator('text=Junior Account Assistant').first().locator('..').locator('..');
    const editButton = vacancyRow.locator('button').nth(1); // Second button is edit
    await editButton.click();
    await page.waitForURL('**/addJobVacancy/**', { timeout: 10000 });
    console.log('✓ Edit Vacancy form opened');

    // STEP 5: UPDATE HIRING MANAGER TO "RAHUL DAS"
    console.log('STEP 5: Updating Hiring Manager to "Rahul Das"');
    const hiringManagerInput = page.locator('input[placeholder="Type for hints..."]')
    .first();
    
    // Clear existing value and enter new one
    await hiringManagerInput.click();
    await hiringManagerInput.clear();
    await hiringManagerInput.fill('Rahul Das');
    await page.waitForTimeout(500); // Wait for dropdown to appear
    
    // Click on the first "Rahul Das" option from dropdown
    const hiringManagerOption = page.locator('text=Rahul Das').first();
    await hiringManagerOption.click();
    console.log('✓ Hiring Manager updated to "Rahul Das"');

    // STEP 6: SAVE CHANGES
    console.log('STEP 6: Saving changes');
    const saveButton = page.locator('button:has-text("Save")').last();
    await saveButton.click();
    await page.waitForTimeout(5000);
    await vacanciesTab.waitFor({ state: 'visible', timeout: 15000 });
    await vacanciesTab.click();
    await page.waitForURL('**/viewJobVacancy', { timeout: 10000 });
    console.log('✓ Changes saved successfully');

    // STEP 7: VERIFY HIRING MANAGER WAS UPDATED
    console.log('STEP 7: Verifying Hiring Manager was updated');
    const updatedHiringManager = page.locator('text=Junior Account Assistant').first()
      .locator('..').locator('..')
      .locator('text=Rahul Das');
    await updatedHiringManager.waitFor({ state: 'visible', timeout: 15000 });
    console.log('✓ Verified: Hiring Manager is now "Rahul Das"');

    // STEP 8: NAVIGATE TO CANDIDATES TAB
    console.log('STEP 8: Navigating to Candidates tab');
    const candidatesTab = page.getByText("Candidates");
    await candidatesTab.click();
    await page.waitForURL('**/recruitment/viewCandidates', { timeout: 10000 });
    console.log('✓ Candidates page loaded');

    // STEP 9: CLICK ADD BUTTON TO CREATE CANDIDATE
    console.log('STEP 9: Clicking Add button to create new candidate');
    const addButton = page.getByText("Add").first();
    await addButton.click();
    await page.waitForURL('**/addCandidate', { timeout: 10000 });
    console.log('✓ Add Candidate form opened');

    // STEP 10: FILL CANDIDATE FORM
    console.log('STEP 10: Filling candidate form');
    const firstNameInput = page.locator('input[placeholder="First Name"]');
    await firstNameInput.fill('Kiwi_FAMyS');
    
    const lastNameInput = page.locator('input[placeholder="Last Name"]');
    await lastNameInput.fill('Test');
    
    // Select vacancy from dropdown
    const vacancyDropdown = page.getByText('-- Select --');
    await vacancyDropdown.click();
    await page.waitForTimeout(300);
    const vacancyOption = page.locator('text=Junior Account Assistant').first();
    await vacancyOption.click();
    
    // Enter email
    const emailInput = page.locator('input[placeholder="Type here"]');
    await emailInput.fill('testqa@gmail.com');
    
    console.log('✓ Candidate form filled:');
    console.log('  - First Name: Kiwi_FAMyS');
    console.log('  - Last Name: Test');
    console.log('  - Email: testqa@gmail.com');
    console.log('  - Vacancy: Junior Account Assistant');

    // STEP 11: SAVE CANDIDATE
    console.log('STEP 11: Saving candidate');
    const candidateSaveButton = page.locator('button:has-text("Save")').last();
    await candidateSaveButton.click();
    await page.waitForLoadState('networkidle');
    console.log('✓ Candidate saved successfully');

    console.log('\n✓✓✓ ALL STEPS COMPLETED SUCCESSFULLY ✓✓✓\n');

  } catch (error) {
    console.error('❌ Test failed:', error);
    throw error;
  } finally {
    await page.close();
  }
});
