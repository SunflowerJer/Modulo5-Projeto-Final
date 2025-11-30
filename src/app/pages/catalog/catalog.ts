import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';
import { CardComponent } from '../../components/card/card';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, CardComponent, TranslateModule],
  templateUrl: './catalog.html',
  styleUrls: ['./catalog.css'],
})
export class CatalogComponent {
  items: Item[] = [];
  loading = false;
  error = '';

  constructor(private itemService: ItemService) {
    if (!localStorage.getItem('user')) {
      window.location.href = '/login';
      return;
    }

    this.loadItems();
  }

  loadItems() {
    this.loading = true;
    this.error = '';

    this.itemService.getAll().subscribe({
      next: (items) => {
        this.items = items;
        this.loading = false;
      },
      error: () => {
        this.error =
          'Não foi possível carregar os itens. Tente novamente mais tarde.';
        this.loading = false;
      },
    });
  }
}