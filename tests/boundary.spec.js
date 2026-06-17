const { test } = require('@playwright/test');
const { CalculatorPage } = require('../pages/CalculatorPage');

test.describe('Boundary Tests', () => {

    test('@regression Division By Zero',
        async ({ page }) => {

            const calculator =
                new CalculatorPage(page);

            await calculator.launchCalculator();

            await calculator.performCalculation(
                '10/0'
            );

            await calculator.verifyResult(
                'Error'
            );
        });

    test('@regression Large Numbers',
        async ({ page }) => {

            const calculator =
                new CalculatorPage(page);

            await calculator.launchCalculator();

            await calculator.performCalculation(
                '999999999+1'
            );

            await calculator.verifyResult(
                '1000000000'
            );
        });
});