import { Injectable } from '@angular/core';
import { EventEmitter } from '@angular/core';
const USER_KEY = 'auth-user';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

    dataSaved = new EventEmitter<void>();
    private readonly TOKEN_KEY = 'TokenRefresh';
  constructor() {}

  clean(): void {
    window.sessionStorage.clear();
  }

  public saveUser(user: any): void {
    window.sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  public getUser(): any {
    const user = window.sessionStorage.getItem(USER_KEY);
    if (user) {
      return JSON.parse(user);
    }

    return {};
  }

  public isLoggedIn(): boolean {
    const user = window.sessionStorage.getItem(USER_KEY);
    if (user) {
      return true;
    }

    return false;
  }


    // refresh token for hostel entry exit

    setToken(tokenData: any): void {
    localStorage.setItem(this.TOKEN_KEY, JSON.stringify(tokenData));
  }

  getToken(): any | null {
    const token = localStorage.getItem(this.TOKEN_KEY);
    return token ? JSON.parse(token) : null;
  }

  clearToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }


}
