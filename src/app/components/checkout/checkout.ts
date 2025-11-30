import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css'],
})
export class CheckoutComponent {
  cardName = '';
  cardNumber = '';
  cardExpiry = '';
  cardCvv = '';
  installments = '1';
  billingAddress = '';

  error = '';
  success = '';
  submitting = false;

  total = 0;
  private cartKey: string;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    const email =
      this.authService.getUserEmail() || localStorage.getItem('user');
    this.cartKey = email ? `cart_${email}` : 'cart';

    const saved = localStorage.getItem(this.cartKey);
    const cart = saved ? JSON.parse(saved) : [];
    this.total = cart.reduce(
      (acc: number, curr: any) => acc + curr.item.price * curr.quantity,
      0
    );
  }

  get hasCart(): boolean {
    return this.total > 0;
  }

  submit() {
    if (this.submitting) return;
    this.submitting = true;
    this.error = '';
    this.success = '';

    if (!this.cardName || !this.cardNumber || !this.cardExpiry || !this.cardCvv) {
      this.error = 'Preencha todos os campos obrigatórios do pagamento.';
      this.submitting = false;
      return;
    }

    setTimeout(() => {
      localStorage.removeItem(this.cartKey);
      this.success = 'Pagamento realizado com sucesso! Obrigado pela compra.';
      this.error = '';
      this.submitting = false;

      setTimeout(() => {
        this.router.navigate(['/']);
      }, 2000);
    }, 800);
  }

  cancel() {
    this.router.navigate(['/carrinho']);
  }
}