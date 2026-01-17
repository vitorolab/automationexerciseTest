import { Page, Locator } from '@playwright/test';

export class SignupPage {
  readonly page: Page;
  readonly enterAccountInformation: Locator;
  readonly titleMrRadioInput: Locator;
  readonly titleMrsRadioInput: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly dayOfBirthSelect: Locator;
  readonly monthOfBirthSelect: Locator;
  readonly yearOfBirthSelect: Locator;
  readonly newsletterCheckbox: Locator;
  readonly offersCheckbox: Locator;
  // Address informations
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly addressInput: Locator;
  readonly addressInput2: Locator;
  readonly countrySelect: Locator;
  readonly stateSelect: Locator;
  readonly citySelect: Locator;
  readonly zipcodeSelect: Locator;
  readonly mobileNumberSelect: Locator;
  readonly createAccountButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.enterAccountInformation = page.getByText('Enter Account Information');
    this.titleMrRadioInput = page.locator('#id_gender1');
    this.titleMrsRadioInput = page.locator('#id_gender2');
    // name and email maybe already filled
    this.nameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="signup-email"]');

    this.passwordInput = page.locator('[data-qa="password"]');
    this.dayOfBirthSelect = page.locator('[data-qa="days"]');
    this.monthOfBirthSelect = page.locator('[data-qa="months"]');
    this.yearOfBirthSelect = page.locator('[data-qa="years"]');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.offersCheckbox = page.locator('#optin');
    // Address informations
    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.companyInput = page.locator('[data-qa="company"]');
    this.addressInput = page.locator('[data-qa="address"]');
    this.addressInput2 = page.locator('[data-qa="address2"]');
    this.countrySelect = page.locator('[data-qa="country"]');
    this.stateSelect = page.locator('[data-qa="state"]');
    this.citySelect = page.locator('[data-qa="city"]');
    this.zipcodeSelect = page.locator('[data-qa="zipcode"]');
    this.mobileNumberSelect = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
  }

  async fillAccountInformation(user: { emailInput: string; nameInput: string; password: string; dayOfBirth: string; monthOfBirth: string; yearOfBirth: string;
    firstName: string; lastName: string; company: string; address: string; address2: string; country: string; 
    state: string; city: string; zipcode: string; mobileNumber: string; }, title: 'Mr' | 'Mrs' = 'Mr') {
    if (title === 'Mr') {
      await this.titleMrRadioInput.check();
    } else {
      await this.titleMrsRadioInput.check();
    }
    await this.passwordInput.fill(user.password);
    await this.dayOfBirthSelect.selectOption(user.dayOfBirth);
    await this.monthOfBirthSelect.selectOption(user.monthOfBirth);
    await this.yearOfBirthSelect.selectOption(user.yearOfBirth);
    await this.newsletterCheckbox.check();
    await this.offersCheckbox.check();
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.addressInput.fill(user.address);
    await this.addressInput2.fill(user.address2);
    await this.countrySelect.selectOption(user.country);
    await this.stateSelect.fill(user.state);
    await this.citySelect.fill(user.city);
    await this.zipcodeSelect.fill(user.zipcode);
    await this.mobileNumberSelect.fill(user.mobileNumber);
  }
}