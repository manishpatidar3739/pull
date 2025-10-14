export interface AuthData {
  token: string;
  email: string;
  name: string;
}

class AuthService {
  signIn(token: string): Promise<AuthData> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          token: token,
          email: 'user@example.com',
          name: 'User Name',
        });
      }, 1000);
    });
  }
}

export const authService = new AuthService();

