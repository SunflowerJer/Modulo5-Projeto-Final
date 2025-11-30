import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Item } from '../../models/item.model';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class CartComponent {
  cart: { item: Item; quantity: number }[] = [];
  total = 0;
  success = '';
  error = '';

  private cartKey: string;

  get loggedUser(): string | null {
    return this.authService.getUserEmail() || localStorage.getItem('user');
  }

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    const email = this.loggedUser;
    this.cartKey = email ? `cart_${email}` : 'cart';

    if (!this.loggedUser) {
      window.location.href = '/login';
      return;
    }
    this.loadCart();
  }

  loadCart() {
    const saved = localStorage.getItem(this.cartKey);
    this.cart = saved ? JSON.parse(saved) : [];
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.cart.reduce(
      (acc, curr) => acc + curr.item.price * curr.quantity,
      0
    );
  }

  removeItem(index: number) {
    this.cart.splice(index, 1);
    localStorage.setItem(this.cartKey, JSON.stringify(this.cart));
    this.calculateTotal();
  }

  clearCart() {
    this.cart = [];
    localStorage.removeItem(this.cartKey);
    this.total = 0;
    this.success = '';
    this.error = '';
  }

  finalizePurchase() {
    if (!this.loggedUser) {
      this.error = 'Faça login para finalizar a compra!';
      this.success = '';
      return;
    }
    if (this.cart.length === 0) {
      return;
    }
    this.router.navigate(['/checkout']);
  }
}