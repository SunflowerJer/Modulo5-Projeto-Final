import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';
import { UploadService } from '../../services/upload.service';

@Component({
  selector: 'app-item-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './item-create.html',
  styleUrls: ['./item-create.css'],
})
export class ItemCreateComponent {
  title = '';
  description = '';
  price: number | null = null;
  stock: number | null = null;
  imageFile: File | null = null;
  imageUrl: string = '';
  error = '';
  success = '';
  loading = false;

  constructor(
    private itemService: ItemService,
    private uploadService: UploadService
  ) {}

  onImageChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.imageFile = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        this.imageUrl = e.target?.result as string;
      };
      reader.readAsDataURL(this.imageFile);
    }
  }

  addItem() {
    if (!this.title || !this.price || !this.stock || !this.imageFile) {
      this.error = 'Preencha todos os campos obrigatórios e selecione uma imagem.';
      this.success = '';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';

    this.uploadService.uploadImage(this.imageFile).subscribe({
      next: (res) => {
        const imageUrlFromApi = res.imageUrl;

        const newItem = new Item(
          {
            title: this.title,
            description: this.description,
            price: this.price!,
            stock: this.stock!,
            imageUrl: imageUrlFromApi,
          }
        );

        this.itemService.add(newItem).subscribe({
          next: () => {
            this.title = '';
            this.description = '';
            this.price = null;
            this.stock = null;
            this.imageFile = null;
            this.imageUrl = '';
            this.error = '';
            this.success = 'Item cadastrado com sucesso!';
            this.loading = false;
          },
          error: () => {
            this.error = 'Erro ao cadastrar item.';
            this.success = '';
            this.loading = false;
          },
        });
      },
      error: () => {
        this.error = 'Erro ao enviar imagem. Tente novamente.';
        this.success = '';
        this.loading = false;
      },
    });
  }
}