import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  confirm = '';
  userType = 'user';
  error = '';
  success = '';
  submitting = false;

  constructor(private authService: AuthService) {}

  register() {
    if (this.submitting) return;
    this.submitting = true;

    if (!this.email || !this.password || !this.confirm) {
      this.error = 'Preencha todos os campos!';
      this.success = '';
      this.submitting = false;
      return;
    }
    if (this.password.length < 3) {
      this.error = 'Senha muito curta!';
      this.success = '';
      this.submitting = false;
      return;
    }
    if (this.password !== this.confirm) {
      this.error = 'As senhas não coincidem!';
      this.success = '';
      this.submitting = false;
      return;
    }

    const finalUsername = this.username || this.email;

    this.error = '';
    this.success = '';

    this.authService.register(finalUsername, this.email, this.password).subscribe({
      next: () => {
        this.success = 'Cadastro realizado com sucesso!';
        this.error = '';
        this.username = '';
        this.email = '';
        this.password = '';
        this.confirm = '';
        this.userType = 'user';
        this.submitting = false;
      },
      error: (err) => {
        const msg =
          err?.error?.error || 'Erro ao cadastrar usuário. Tente novamente.';
        this.error = msg;
        this.success = '';
        this.submitting = false;
      },
    });
  }
}