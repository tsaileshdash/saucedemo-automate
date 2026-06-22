# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Login Scenarios >> Locked User Login
- Location: tests/login.spec.js:45:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'username')
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | const LoginPage = require('../pages/LoginPage');
  4  | const InventoryPage = require('../pages/InventoryPage');
  5  | 
  6  | const loginData = require('../testData/loginData.json');
  7  | 
  8  | test.describe('Login Scenarios', () => {
  9  | 
  10 |     test('Valid Login', async ({ page }) => {
  11 | 
  12 |         const loginPage = new LoginPage(page);
  13 |         const inventoryPage = new InventoryPage(page);
  14 | 
  15 |         await loginPage.navigate();
  16 | 
  17 |         await loginPage.login(
  18 |             loginData.validUser.username,
  19 |             loginData.validUser.password
  20 |         );
  21 | 
  22 |         await expect(page).toHaveURL(/inventory/);
  23 | 
  24 |         const title = await inventoryPage.getPageTitle();
  25 | 
  26 |         expect(title).toBe('Products');
  27 |     });
  28 |     test('Invalid Login', async ({ page }) => {
  29 | 
  30 |     const loginPage = new LoginPage(page);
  31 | 
  32 |     await loginPage.navigate();
  33 | 
  34 |     await loginPage.login(
  35 |         loginData.invalidUser.username,
  36 |         loginData.invalidUser.password
  37 |     );
  38 | 
  39 |     const error = await loginPage.getErrorMessage();
  40 | 
  41 |     expect(error).toContain(
  42 |         'Username and password do not match'
  43 |     );
  44 | });
  45 | test('Locked User Login', async ({ page }) => {
  46 | 
  47 |     const loginPage = new LoginPage(page);
  48 | 
  49 |     await loginPage.navigate();
  50 | 
  51 |     await loginPage.login(
> 52 |         loginData.lockedUser.username,
     |                              ^ TypeError: Cannot read properties of undefined (reading 'username')
  53 |         loginData.lockedUser.password
  54 |     );
  55 | 
  56 |     const error = await loginPage.getErrorMessage();
  57 | 
  58 |     expect(error).toContain(
  59 |         'Sorry, this user has been locked out'
  60 |     );
  61 | });
  62 | test('Empty Login', async ({ page }) => {
  63 | 
  64 |     const loginPage = new LoginPage(page);
  65 | 
  66 |     await loginPage.navigate();
  67 | 
  68 |     await loginPage.login('', '');
  69 | 
  70 |     const error = await loginPage.getErrorMessage();
  71 | 
  72 |     expect(error).toContain(
  73 |         'Username is required'
  74 |     );
  75 | });
  76 | 
  77 | 
  78 | });
```