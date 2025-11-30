export class Item {
  id: number;
  title: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string;
  createdAt: string;

  constructor(data: {
    title: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
  }, id?: number, createdAt?: string) {
    this.id = id ?? Date.now();
    this.title = data.title;
    this.description = data.description;
    this.price = data.price;
    this.stock = data.stock;
    this.imageUrl = data.imageUrl;
    this.createdAt = createdAt ?? new Date().toISOString();
  }
}