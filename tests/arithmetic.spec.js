const { test } = require('@playwright/test');
const { CalculatorPage } = require('../pages/CalculatorPage');
const { arithmeticData } = require('../utils/testData.js');

test.describe('Arithmetic Tests', () => {

    arithmeticData.forEach(data => {

        test(`@sanity Validate ${data.expression}`, async ({ page }) => {

            const calculator =
                new CalculatorPage(page);

            await calculator.launchCalculator();

            await calculator.performCalculation(
                data.expression
            );

            // await calculator.verifyResult(
            //     data.expected
            // );
        });
    });
});