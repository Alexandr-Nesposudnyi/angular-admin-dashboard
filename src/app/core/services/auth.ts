import { Injectable } from '@angular/core';

const TOKEN_KEY = 'auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  async login(email: string, password: string): Promise<void> {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 400));

    if (!email || !password) {
      throw new Error('Invalid credentials');
    }

    localStorage.setItem(TOKEN_KEY, 'mock-token');
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return Boolean(localStorage.getItem(TOKEN_KEY));
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }
}