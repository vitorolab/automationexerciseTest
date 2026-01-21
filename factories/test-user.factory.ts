import { TestUser } from '../models/test-user.model';

export function createTestUser(baseName = 'Test User'): TestUser {
  const timestamp = Date.now();

  return {
    title: 'Mr',
    name: `${baseName} ${timestamp}`,
    email: `testuser_${timestamp}@testmail.com`,
    password: `password_${timestamp}`,
    dayOfBirth: '10',
    monthOfBirth: 'May',
    yearOfBirth: '1990',
    firstName: 'Test',
    lastName: 'User',
    company: 'Test Company',
    address: '123 Test St',
    address2: 'Apt 4',
    country: 'United States',
    state: 'Test State',
    city: 'Test City',
    zipcode: '12345',
    mobileNumber: '1234567890'
  };
}
