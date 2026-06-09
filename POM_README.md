# OrangeHRM Recruitment Workflow - Page Object Model (POM)

## Overview
This project contains a comprehensive Page Object Model implementation for automating the OrangeHRM recruitment workflow using Playwright JavaScript.

## Project Structure

```
pages/
├── BasePage.js              # Base class with common functionality
├── LoginPage.js             # Login page operations
├── RecruitmentPage.js       # Recruitment module navigation
├── VacancyPage.js           # Vacancy list and search operations
├── EditVacancyPage.js       # Edit vacancy form
├── CandidatePage.js         # Candidate list and search operations
└── AddCandidatePage.js      # Add candidate form

tests/
└── recruitment-workflow.spec.js  # Complete test suite with multiple test cases
```

## Page Objects Description

### 1. BasePage.js
Base class providing common methods used across all page objects:
- Navigation methods
- Element interaction (click, fill, select)
- Waits and visibility checks
- Screenshot capture
- URL verification

### 2. LoginPage.js
Handles login operations:
- `navigateToLoginPage()` - Navigate to login page
- `enterUsername(username)` - Enter username
- `enterPassword(password)` - Enter password
- `clickLoginButton()` - Click login button
- `login(username, password)` - Complete login workflow
- `verifyLoginSuccess()` - Verify successful login

### 3. RecruitmentPage.js
Navigation and module operations:
- `navigateToRecruitmentModule()` - Go to recruitment module
- `clickCandidatesTab()` - Switch to Candidates tab
- `clickVacanciesTab()` - Switch to Vacancies tab
- `clickAddButton()` - Click Add button
- `verifyRecruitmentPageLoaded()` - Verify page loaded

### 4. VacancyPage.js
Vacancy list and search operations:
- `navigateToVacancies()` - Navigate to vacancies page
- `clickEditVacancy(vacancyName)` - Click edit on specific vacancy
- `verifyVacancyExists(vacancyName)` - Verify vacancy in list
- `getHiringManagerForVacancy(vacancyName)` - Get hiring manager
- `verifyRecordCount(count)` - Verify number of records

### 5. EditVacancyPage.js
Edit vacancy form operations:
- `setHiringManager(hiringManagerName)` - Set hiring manager
- `getVacancyName()` - Get vacancy name
- `getJobTitle()` - Get job title
- `getHiringManager()` - Get hiring manager
- `clickSaveButton()` - Save changes
- `updateHiringManagerAndSave(hiringManagerName)` - Update and save in one call

### 6. CandidatePage.js
Candidate list and search operations:
- `navigateToCandidates()` - Navigate to candidates page
- `clickAddButton()` - Click Add button
- `searchCandidate(candidateName)` - Search for candidate
- `verifyCandidateExists(candidateName)` - Verify candidate in list
- `getCandidateStatus(candidateName)` - Get candidate status

### 7. AddCandidatePage.js
Add candidate form operations:
- `enterFirstName(firstName)` - Enter first name
- `enterLastName(lastName)` - Enter last name
- `selectVacancy(vacancyName)` - Select vacancy
- `enterEmail(email)` - Enter email
- `enterContactNumber(contactNumber)` - Enter contact number
- `enterKeywords(keywords)` - Enter keywords
- `setConsentCheckbox(isChecked)` - Set consent checkbox
- `fillCandidateForm(candidateData)` - Fill complete form
- `addCandidate(candidateData)` - Add and save candidate

## Usage Examples

### Example 1: Login
```javascript
const LoginPage = require('./pages/LoginPage');

const loginPage = new LoginPage(page);
await loginPage.navigateToLoginPage();
await loginPage.login('Admin', 'admin123');
await loginPage.verifyLoginSuccess();
```

### Example 2: Update Vacancy Hiring Manager
```javascript
const RecruitmentPage = require('./pages/RecruitmentPage');
const VacancyPage = require('./pages/VacancyPage');
const EditVacancyPage = require('./pages/EditVacancyPage');

const recruitmentPage = new RecruitmentPage(page);
const vacancyPage = new VacancyPage(page);
const editVacancyPage = new EditVacancyPage(page);

await recruitmentPage.navigateToRecruitmentModule();
await recruitmentPage.clickVacanciesTab();
await vacancyPage.clickEditVacancy('Junior Account Assistant');
await editVacancyPage.updateHiringManagerAndSave('Rahul Das');
```

### Example 3: Create New Candidate
```javascript
const CandidatePage = require('./pages/CandidatePage');
const AddCandidatePage = require('./pages/AddCandidatePage');

const candidatePage = new CandidatePage(page);
const addCandidatePage = new AddCandidatePage(page);

await candidatePage.navigateToCandidates();
await candidatePage.clickAddButton();

const candidateData = {
  firstName: 'Kiwi_FAMyS',
  lastName: 'Test',
  email: 'testqa@gmail.com',
  vacancy: 'Junior Account Assistant'
};

await addCandidatePage.addCandidate(candidateData);
```

## Running Tests

### Install Dependencies
```bash
npm install @playwright/test
```

### Run All Tests
```bash
npx playwright test tests/recruitment-workflow.spec.js
```

### Run Specific Test
```bash
npx playwright test tests/recruitment-workflow.spec.js -g "Step 1"
```

### Run Tests in Debug Mode
```bash
npx playwright test tests/recruitment-workflow.spec.js --debug
```

### Run with UI
```bash
npx playwright test tests/recruitment-workflow.spec.js --ui
```

## Test Cases

### Test 1: Login to OrangeHRM
- Navigate to login page
- Enter credentials (Admin/admin123)
- Verify successful login

### Test 2: Manage Vacancy - Update Hiring Manager
- Login to OrangeHRM
- Navigate to Recruitment > Vacancies
- Select "Junior Account Assistant" vacancy
- Update Hiring Manager to "Rahul Das"
- Verify changes saved

### Test 3: Create Candidate
- Login to OrangeHRM
- Navigate to Recruitment > Candidates
- Click Add button
- Fill candidate form:
  - First Name: Kiwi_FAMyS
  - Last Name: Test
  - Email: testqa@gmail.com
  - Vacancy: Junior Account Assistant
- Save candidate
- Verify candidate created with "Application Initiated" status

### Test 4: Complete Workflow
- Execute all three operations in sequence
- Verify each step completes successfully

## Best Practices Used

1. **Page Object Model Pattern**: Each page has its own class with methods representing user interactions
2. **Separation of Concerns**: Test logic separated from page interaction code
3. **Reusability**: Common methods in BasePage reduce code duplication
4. **Maintainability**: Easy to update selectors and locators in one place
5. **Readability**: Clear, descriptive method names
6. **Wait Strategies**: Proper waits for elements and navigation
7. **Error Handling**: Assertions verify expected outcomes
8. **Async/Await**: Modern async patterns throughout

## Key Locators Used

### Login Page
- `input[name="username"]` - Username input
- `input[name="password"]` - Password input
- `button:has-text("Login")` - Login button

### Vacancy Page
- `text="${vacancyName}"` - Vacancy name in table
- `text="Hiring Manager"` - Hiring Manager column

### Candidate Page
- `text="${candidateName}"` - Candidate name in table
- `text="Application Initiated"` - Candidate status

## Tips for Maintenance

1. **Update Selectors**: If UI changes, update locators in respective page classes
2. **Add New Methods**: Extend page classes with new methods for new features
3. **Reuse Workflows**: Create helper methods for common multi-step operations
4. **Document Methods**: Add JSDoc comments for new methods
5. **Keep Locators Simple**: Use role locators and text selectors for stability

## Troubleshooting

### Element Not Found
- Check if element is within iframe
- Verify selector syntax
- Use page.pause() to debug interactively

### Timeout Errors
- Increase timeout values if application is slow
- Check network conditions
- Verify element is actually present on page

### Navigation Fails
- Verify URL pattern in waitForURL()
- Check if page navigation is conditional
- Use page.goto() directly if needed

## Future Enhancements

1. Add data-driven test templates
2. Implement screenshot comparison for visual testing
3. Add comprehensive error logging
4. Create test reporting dashboard
5. Add performance benchmarking
6. Implement cross-browser testing
7. Add accessibility testing

## Contact & Support

For issues or questions regarding this POM implementation, please refer to the Playwright documentation:
- https://playwright.dev/docs/pom
- https://playwright.dev/docs/best-practices
