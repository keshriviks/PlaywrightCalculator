const { test } = require('@playwright/test');
const { CalculatorPage } = require('../pages/CalculatorPage');

test.describe('Scientific Functions', () => {

    test('@regression Verify Square Root',
        async ({ page }) => {

            const calculator =
                new CalculatorPage(page);

            await calculator.launchCalculator();

            await calculator.clickButton('2');
            await calculator.clickButton('5');

            await calculator.clickButton('√');

            await calculator.verifyResult('5');
        });

    test('@regression Verify Factorial',
        async ({ page }) => {

            const calculator =
                new CalculatorPage(page);

            await calculator.launchCalculator();

            await calculator.clickButton('5');

            await calculator.clickButton('!');

            await calculator.verifyResult('120');
        });
});