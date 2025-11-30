import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';
import { FormsModule } from '@angular/forms';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal';
import { ItemEditComponent } from '../item-edit/item-edit';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, ConfirmModalComponent, ItemEditComponent, TranslateModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
})
export class AdminComponent implements OnInit {
  items: Item[] = [];
  title = '';
  description = '';
  price: number | null = null;
  stock: number | null = null;
  imageUrl = '';
  error = '';
  success = '';

  showModal = false;
  itemToRemove: Item | null = null;

  showEditModal: boolean = false;
  editIndex: number = -1;
  editItem: Item = {
    id: 0,
    title: '',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: '',
    createdAt: new Date().toISOString(),
  };

  loading = false;

  constructor(private itemService: ItemService) {}

  ngOnInit() {
    if (!this.isAdmin()) {
      window.location.href = '/';
      return;
    }
    this.loadItems();
  }

  isAdmin(): boolean {
    return localStorage.getItem('type') === 'admin';
  }

  loadItems() {
    this.loading = true;
    this.error = '';
    this.success = '';

    this.itemService.getAll().subscribe({
      next: (items) => {
        this.items = items;
        this.loading = false;
      },
      error: () => {
        this.error = 'Não foi possível carregar os itens.';
        this.loading = false;
      },
    });
  }

  addItem() {
    if (!this.title || !this.price || !this.stock) {
      this.error = 'Preencha todos os campos obrigatórios.';
      this.success = '';
      return;
    }

    const newItem = new Item(
      {
        title: this.title,
        description: this.description,
        price: this.price,
        stock: this.stock,
        imageUrl:
          this.imageUrl || 'https://via.placeholder.com/128x192?text=Novo+Filme',
      }
    );

    this.loading = true;
    this.error = '';
    this.success = '';

    this.itemService.add(newItem).subscribe({
      next: (created) => {
        this.items.push(created);

        this.title = '';
        this.description = '';
        this.price = null;
        this.stock = null;
        this.imageUrl = '';
        this.error = '';
        this.success = 'Item cadastrado!';
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao cadastrar item.';
        this.success = '';
        this.loading = false;
      },
    });
  }

  openConfirmModal(item: Item) {
    this.itemToRemove = item;
    this.showModal = true;
    this.error = '';
    this.success = '';
  }

  confirmRemove() {
    if (!this.itemToRemove) {
      this.showModal = false;
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.itemService.remove(this.itemToRemove.id).subscribe({
      next: () => {
        this.items = this.items.filter(
          (i) => i.id !== this.itemToRemove!.id
        );
        this.success = 'Item removido com sucesso!';
        this.loading = false;
        this.itemToRemove = null;
        this.showModal = false;
      },
      error: () => {
        this.error = 'Erro ao remover item.';
        this.loading = false;
        this.itemToRemove = null;
        this.showModal = false;
      },
    });
  }

  cancelRemove() {
    this.itemToRemove = null;
    this.showModal = false;
  }

  openEditModal(item: Item, idx: number) {
    this.editItem = { ...item };
    this.editIndex = idx;
    this.showEditModal = true;
    this.success = '';
    this.error = '';
  }

  saveEdit(edited: Item) {
    if (this.editIndex < 0) {
      this.closeEditModal();
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.itemService.update(edited).subscribe({
      next: (updated) => {
        this.items[this.editIndex] = updated;
        this.success = 'Item editado com sucesso!';
        this.loading = false;
        this.closeEditModal();
      },
      error: () => {
        this.error = 'Erro ao editar item.';
        this.loading = false;
        this.closeEditModal();
      },
    });
  }

  closeEditModal() {
    this.showEditModal = false;
    this.editIndex = -1;
  }
}