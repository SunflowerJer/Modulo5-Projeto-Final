import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Item } from '../../models/item.model';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../services/auth.service';
import { ItemService } from '../../services/item.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './card.html',
  styleUrls: ['./card.css'],
})
export class CardComponent {
  @Input() item!: Item;
  showDetails = false;
  addedToCart = false;

  constructor(
    private authService: AuthService,
    private itemService: ItemService,
    private router: Router
  ) {}

  private getCartKey(): string {
    const email = this.authService.getUserEmail() || localStorage.getItem('user');
    return email ? `cart_${email}` : 'cart';
  }

  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  addToCart() {
    const cartKey = this.getCartKey();
    const saved = localStorage.getItem(cartKey);
    let cart: { item: Item; quantity: number }[] = saved
      ? JSON.parse(saved)
      : [];

    const idx = cart.findIndex((entry) => entry.item.id === this.item.id);
    if (idx >= 0) {
      if (cart[idx].quantity < this.item.stock) {
        cart[idx].quantity += 1;
      }
    } else {
      cart.push({ item: this.item, quantity: 1 });
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));

    this.addedToCart = true;
    setTimeout(() => {
      this.addedToCart = false;
    }, 2000);
  }

  editItemFromCard() {
    localStorage.setItem('editItemId', String(this.item.id));
    this.router.navigate(['/admin']);
  }

  removeItemFromCard() {
    if (!confirm('Tem certeza que deseja remover este item?')) {
      return;
    }

    this.itemService.remove(this.item.id).subscribe({
      next: () => {
        window.location.reload();
      },
      error: () => {
        alert('Erro ao remover item.');
      },
    });
  }

  openDetails() {
    this.showDetails = true;
  }

  closeDetails() {
    this.showDetails = false;
  }
}