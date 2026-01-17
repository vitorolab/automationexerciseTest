export interface TestUser {
  name: string;
  email: string;
  password: string;
  dayOfBirth: string;
  monthOfBirth: string;
  yearOfBirth: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
  title: string;
}

export function createTestUser(baseName = 'Test User'): TestUser {
  const timestamp = Date.now();

  const title = 'Mr';
  const name = `${baseName} ${timestamp}`;
  const email = `testuser_${timestamp}@testmail.com`;
  const password = `password_${timestamp}`;
  const dayOfBirth = '10';
  const monthOfBirth = 'May';
  const yearOfBirth = '1990';
  const firstName = 'Test';
  const lastName = 'User';
  const company = 'Test Company';
  const address = '123 Test St';
  const address2 = 'Apt 4';
  const country = 'United States';
  const state = 'Test State';
  const city = 'Test City';
  const zipcode = '12345';
  const mobileNumber = '1234567890';

  return { name, email, password, dayOfBirth, monthOfBirth, yearOfBirth, firstName, lastName, company, address, address2, country, state, city, zipcode, mobileNumber, title };
}
