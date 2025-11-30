import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  error = '';
  success = '';
  loggedIn = false;
  userType: string | null = null;
  loading = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.loggedIn = true;
      this.email = this.authService.getUserEmail() || '';
      this.userType = this.authService.getUserType();
    }
  }

  login() {
    if (!this.email || !this.password) {
      this.error = 'Preencha todos os campos!';
      this.success = '';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.loggedIn = true;
        this.userType = this.authService.getUserType();
        this.success = 'Login realizado com sucesso!';
        this.error = '';
        this.loading = false;
      },
      error: (err) => {
        const msg =
          err?.error?.error || 'Credenciais inválidas ou erro ao fazer login.';
        this.error = msg;
        this.success = '';
        this.loggedIn = false;
        this.userType = null;
        this.loading = false;
      },
    });
  }

  logout() {
    this.authService.logout();
    this.loggedIn = false;
    this.email = '';
    this.password = '';
    this.error = '';
    this.success = '';
    this.userType = null;
  }
}