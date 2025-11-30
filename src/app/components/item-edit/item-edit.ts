import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Item } from '../../models/item.model';

@Component({
  selector: 'app-item-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './item-edit.html',
  styleUrls: ['./item-edit.css'],
})
export class ItemEditComponent implements OnChanges {
  @Input() item!: Item;
  @Input() show = false;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Item>();

  tmpItem: Item = { ...this.item };
  error = '';

  ngOnChanges() {
    this.tmpItem = { ...this.item };
  }

  submit() {
    if (!this.tmpItem.title || !this.tmpItem.price || !this.tmpItem.stock) {
      this.error = 'Preencha todos os campos obrigatórios!';
      return;
    }
    this.save.emit(this.tmpItem);
    this.close.emit();
  }

  cancel() {
    this.close.emit();
  }
}