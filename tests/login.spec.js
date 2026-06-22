const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');

const loginData =
require('../testData/loginData.json');

const constants =
require('../utils/constants');

loginData.loginScenarios.forEach((scenario) => {

    test(`Login Scenario : ${scenario.testName}`,
    async ({ page }) => {

        const loginPage =
        new LoginPage(page);

        const inventoryPage =
        new InventoryPage(page);

        await loginPage.navigate();

        await loginPage.login(
            scenario.username,
            scenario.password
        );

        switch(scenario.expectedResult){

            case 'success':

                await expect(page)
                .toHaveURL(/inventory/);

                const title =
                await inventoryPage.getPageTitle();

                expect(title)
                .toBe('Products');

                break;

            case 'locked':

                await expect(
                    page.locator('[data-test="error"]')
                ).toContainText(
                    constants.ERROR_MESSAGES.LOCKED_USER
                );

                break;

            case 'invalid':

                await expect(
                    page.locator('[data-test="error"]')
                ).toContainText(
                    constants.ERROR_MESSAGES.INVALID_LOGIN
                );

                break;

            case 'empty':

                await expect(
                    page.locator('[data-test="error"]')
                ).toContainText(
                    constants.ERROR_MESSAGES.EMPTY_USER
                );

                break;
        }
    });
});
