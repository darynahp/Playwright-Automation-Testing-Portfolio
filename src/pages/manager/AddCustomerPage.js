import { test, expect } from '@playwright/test';

export class AddCustomerPage {
  constructor(page) {
    this.page = page;
    this.firstNameField = page.getByPlaceholder('First Name');
    this.lastNameField = page.getByPlaceholder('Last Name');
    this.postCodeField = page.getByPlaceholder('Post Code');
    this.addCustomerButton = page.getByRole('form').getByRole('button', { name: 'Add Customer' });
    this.customersButton = page.getByRole('button', { name: 'Customers' });
    this.openAccountButton = page.getByRole('button', { name: 'Open Account' });
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/addCust',);
  }

  async firstNameFieldFill(firstName) {
    await this.firstNameField.fill(firstName);
  }

  async lastNameFieldFill(lastName) {
    await this.lastNameField.fill(lastName);
  }

  async postCodeFieldFill(postCode) {
    await this.postCodeField.fill(postCode);
  }

  async addCustomerButtonClick() {
    await this.addCustomerButton.click();
  }

  async customersButtonClick() {
    await this.customersButton.click();
  }

  async openAccountButtonClick() {
    await this.openAccountButton.click();
  }
}
