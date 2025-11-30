import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { TranslateModule } from '@ngx-translate/core';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class HeaderComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private i18n: I18nService
  ) {}

  ngOnInit(): void {
    this.i18n.init();
  }

  get loggedUser(): string | null {
    return this.authService.getUserEmail();
  }

  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  get currentLang(): 'pt' | 'en' {
    return this.i18n.language;
  }

  setLanguage(lang: 'pt' | 'en') {
    this.i18n.setLanguage(lang);
  }

  get cartCount(): number {
    const email =
      this.authService.getUserEmail() || localStorage.getItem('user');
    const cartKey = email ? `cart_${email}` : 'cart';

    const saved = localStorage.getItem(cartKey);
    if (!saved) return 0;
    try {
      const cart = JSON.parse(saved) as { item: any; quantity: number }[];
      return cart.reduce((acc, curr) => acc + (curr.quantity || 0), 0);
    } catch {
      return 0;
    }
  }

  logout() {
    this.authService.logout();
    window.location.reload();
  }
}