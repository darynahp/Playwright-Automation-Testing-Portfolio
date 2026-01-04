import { expect } from '@playwright/test';

export class OpenAccountPage {
  constructor(page) {
    this.page = page;
    this.customerDropDown = page.locator('#userSelect');
    this.currencyDropDown = page.locator('#currency');
    this.processButton = page.getByRole('button', { name: 'Process' });
    this.customersButton = page.getByRole('button', { name: 'Customers' });
  }

  async open() {
    await this.page.goto(
      '/angularJs-protractor/BankingProject/#/manager/openAccount',
    );
  }

  async selectCustomer(customer) {
    await this.customerDropDown.waitFor({ state: 'visible' });
    await this.customerDropDown.selectOption({ label: customer });
  }

  async selectCurrency(currency) {
    await this.currencyDropDown.waitFor({ state: 'visible' });
    await this.currencyDropDown.selectOption({ label: currency });
  }

  async currDropDownValue(expectedText) {
    const selectedOption = this.currencyDropDown.locator('option:checked');
    await expect(selectedOption).toHaveText(expectedText);
  }

  async processButtonClick() {
    await this.processButton.click();
  }

  async customersButtonClick() {
    await this.customersButton.click();
  }
}
