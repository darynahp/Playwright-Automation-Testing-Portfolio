import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    this.lastRowCustTabl = page.getByRole('row').last();
    this.firstRowCustTabl = page.getByRole('row').nth(1);
    this.secondRowCustTabl = page.getByRole('row').nth(2);
    this.lastRowFirstName = this.lastRowCustTabl.getByRole('cell').nth(0);
    this.lastRowLastName = this.lastRowCustTabl.getByRole('cell').nth(1);
    this.lastRowPostCode = this.lastRowCustTabl.getByRole('cell').nth(2);
    this.lastRowAccountNumber = this.lastRowCustTabl.getByRole('cell').nth(3);
    this.lastRowDltCustButton = this.lastRowCustTabl
      .getByRole('cell')
      .nth(4)
      .getByRole('button', { name: 'Delete' });
    this.searchCustomerField = page.getByPlaceholder('Search Customer');
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/list');
  }

  async lastRowFirstNameVisible() {
    await expect(this.lastRowFirstName).toBeVisible();
  }

  async lastRowLastNameVisible() {
    await expect(this.lastRowLastName).toBeVisible();
  }

  async lastRowPostCodeVisible() {
    await expect(this.lastRowPostCode).toBeVisible();
  }

  async lastRowAccountNumberEmpty() {
    await expect(this.lastRowAccountNumber).toBeEmpty();
  }

  async lastRowAccountNumberVisible() {
    await expect(this.lastRowAccountNumber).toBeVisible();
  }

  getCustomerRowByFirstName(firstName) {
    return this.page
      .getByRole('row')
      .filter({
        has: this.page.getByRole('cell', { name: firstName, exact: true }),
      });
  }

  async deleteCustomerByFirstName(firstName) {
    const row = this.getCustomerRowByFirstName(firstName);
    await row.getByRole('button', { name: 'Delete' }).click();
  }

  async assertCustomerNotPresent(firstName) {
    await expect(
      this.getCustomerRowByFirstName(firstName)
    ).toHaveCount(0);
  }

  async searchCustomerFieldFill(value) {
    await this.searchCustomerField.pressSequentially(value, { delay: 50 });
  }

  async firstRowCustTablVisible() {
    await expect(this.firstRowCustTabl).toBeVisible();
  }

  async secondRowCustTablHidden() {
    await expect(this.secondRowCustTabl).toBeHidden();
  }
}
