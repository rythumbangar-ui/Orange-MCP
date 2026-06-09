/**
 * End-to-End Recruitment Workflow Test
 * Tests complete recruitment workflow:
 * 1. Login
 * 2. Manage Vacancy (Update Hiring Manager)
 * 3. Create Candidate
 */

const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const RecruitmentPage = require('../pages/RecruitmentPage');
const VacancyPage = require('../pages/VacancyPage');
const EditVacancyPage = require('../pages/EditVacancyPage');
const CandidatePage = require('../pages/CandidatePage');
const AddCandidatePage = require('../pages/AddCandidatePage');

test.describe('OrangeHRM Recruitment Workflow', () => {
  let page;
  let loginPage;
  let recruitmentPage;
  let vacancyPage;
  let editVacancyPage;
  let candidatePage;
  let addCandidatePage;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    
    // Initialize Page Objects
    loginPage = new LoginPage(page);
    recruitmentPage = new RecruitmentPage(page);
    vacancyPage = new VacancyPage(page);
    editVacancyPage = new EditVacancyPage(page);
    candidatePage = new CandidatePage(page);
    addCandidatePage = new AddCandidatePage(page);
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('Step 1: Login to OrangeHRM', async () => {
    // Navigate to login page
    await loginPage.navigateToLoginPage();
    
    // Verify login page loaded
    const usernameInput = page.locator('input[name="username"]');
    await expect(usernameInput).toBeVisible();
    
    // Perform login
    await loginPage.login('Admin', 'admin123');
    
    // Verify successful login
    await loginPage.verifyLoginSuccess();
  });

  test('Step 2: Manage Vacancy - Update Hiring Manager', async () => {
    // Login
    await loginPage.navigateToLoginPage();
    await loginPage.login('Admin', 'admin123');
    
    // Navigate to Recruitment module
    await recruitmentPage.navigateToRecruitmentModule();
    
    // Go to Vacancies tab
    await recruitmentPage.clickVacanciesTab();
    
    // Verify vacancy exists
    await vacancyPage.verifyVacancyExists('Junior Account Assistant');
    
    // Click Edit on the vacancy
    await vacancyPage.clickEditVacancy('Junior Account Assistant');
    
    // Verify Edit page loaded
    await editVacancyPage.verifyEditVacancyPageLoaded();
    
    // Update Hiring Manager
    await editVacancyPage.updateHiringManagerAndSave('Rahul Das');
    
    // Verify we're back on Vacancies list
    await vacancyPage.verifyVacancyExists('Junior Account Assistant');
    
    // Verify Hiring Manager is updated to 'Rahul Das'
    const hiringManager = await vacancyPage.getHiringManagerForVacancy('Junior Account Assistant');
    expect(hiringManager.trim()).toBe('Rahul Das');
  });

  test('Step 3: Create Candidate', async () => {
    // Login
    await loginPage.navigateToLoginPage();
    await loginPage.login('Admin', 'admin123');
    
    // Navigate to Recruitment module
    await recruitmentPage.navigateToRecruitmentModule();
    
    // Make sure we're on Candidates tab
    await recruitmentPage.clickCandidatesTab();
    
    // Click Add button
    await recruitmentPage.clickAddButton();
    
    // Verify Add Candidate page loaded
    await addCandidatePage.verifyAddCandidatePageLoaded();
    
    // Fill in candidate details
    const candidateData = {
      firstName: 'Kiwi_FAMyS',
      lastName: 'Test',
      email: 'testqa@gmail.com',
      vacancy: 'Junior Account Assistant',
      contactNumber: '1234567890',
      consentToKeepData: true
    };
    
    await addCandidatePage.fillCandidateForm(candidateData);
    
    // Verify form is filled correctly
    expect(await addCandidatePage.getFirstName()).toBe('Kiwi_FAMyS');
    expect(await addCandidatePage.getLastName()).toBe('Test');
    expect(await addCandidatePage.getEmail()).toBe('testqa@gmail.com');
    
    // Save candidate
    await addCandidatePage.clickSaveButton();
    
    // Verify candidate was added and status is "Application Initiated"
    await candidatePage.verifyCandidateExists('Kiwi_FAMyS Test');
  });

  test('Step 4: Complete Workflow - Login → Manage Vacancy → Create Candidate', async () => {
    // STEP 1: LOGIN
    await loginPage.navigateToLoginPage();
    await loginPage.login('Admin', 'admin123');
    await loginPage.verifyLoginSuccess();
    
    // STEP 2: MANAGE VACANCY
    await recruitmentPage.navigateToRecruitmentModule();
    await recruitmentPage.clickVacanciesTab();
    await vacancyPage.verifyVacancyExists('Junior Account Assistant');
    await vacancyPage.clickEditVacancy('Junior Account Assistant');
    await editVacancyPage.verifyEditVacancyPageLoaded();
    await editVacancyPage.updateHiringManagerAndSave('Rahul Das');
    
    // Verify update
    const hiringManager = await vacancyPage.getHiringManagerForVacancy('Junior Account Assistant');
    expect(hiringManager.trim()).toBe('Rahul Das');
    
    // STEP 3: CREATE CANDIDATE
    await recruitmentPage.clickCandidatesTab();
    await recruitmentPage.clickAddButton();
    await addCandidatePage.verifyAddCandidatePageLoaded();
    
    const candidateData = {
      firstName: 'Kiwi_FAMyS',
      lastName: 'Test',
      email: 'testqa@gmail.com',
      vacancy: 'Junior Account Assistant',
      consentToKeepData: true
    };
    
    await addCandidatePage.fillCandidateForm(candidateData);
    await addCandidatePage.clickSaveButton();
    
    // Verify candidate was created
    await candidatePage.verifyCandidateExists('Kiwi_FAMyS Test');
    
    console.log('✓ Complete workflow executed successfully');
  });
});
