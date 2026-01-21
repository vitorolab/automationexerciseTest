import { LoginUser } from '../models/login-user.model';

export function existingTestUser(): LoginUser {
  return {
    email: 'vitorol.ab@gmail.com',
    password: '123456789'
  };
}
