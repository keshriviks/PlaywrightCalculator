const {expect} = require('@playwright/test')

class CalculatorPage{

    constructor(page) {
        this.page = page;

        this.display = "//input[@id='display']";
        this.numberClick1="//button[text()="${text}"]";
    }

    getNumberButton(text) {
    return `//button[text()='${text}']`;
    }


     async launchCalculator() {

        await this.page.goto('https://rbihubcodechallenge.github.io/calculator/index.html');
    }

    async clickButton(value) {

        await this.page.locator(`text="${value}"`).click();
    }
     async performCalculation(expression) {

        for (const char of expression) {

            if (char !== ' ') {

                await this.clickButton(char);
            }
        }

        await this.clickButton('=');
    }

    async getResult() {

        return await this.page.locator(this.display).textContent();
    }

    async verifyResult(expected) {

        await expect(
            this.page.locator(this.display)
        ).toHaveText(expected);
    }
     async clear() {

        await this.clickButton('C');
    }
}

module.exports = { CalculatorPage }