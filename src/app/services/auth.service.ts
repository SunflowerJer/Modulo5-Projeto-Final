import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface LoginResponse {
  token: string;
}

interface CreateUserDto {
  username: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API_URL = 'http://localhost:3000';

  private readonly TOKEN_KEY = 'token';
  private readonly USER_EMAIL_KEY = 'user';
  private readonly USER_TYPE_KEY = 'type';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.API_URL}/login`, { email, password })
      .pipe(
        tap((res) => {
          localStorage.setItem(this.TOKEN_KEY, res.token);
          localStorage.setItem(this.USER_EMAIL_KEY, email);
          const type = email === 'admin@admin.com' ? 'admin' : 'user';
          localStorage.setItem(this.USER_TYPE_KEY, type);
        })
      );
  }

  register(username: string, email: string, password: string): Observable<any> {
    const body: CreateUserDto = { username, email, password };
    return this.http.post(`${this.API_URL}/users`, body);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_EMAIL_KEY);
    localStorage.removeItem(this.USER_TYPE_KEY);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUserEmail(): string | null {
    return localStorage.getItem(this.USER_EMAIL_KEY);
  }

  getUserType(): string | null {
    return localStorage.getItem(this.USER_TYPE_KEY);
  }

  isAdmin(): boolean {
    return this.getUserType() === 'admin';
  }
}