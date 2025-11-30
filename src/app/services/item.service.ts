import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Item } from '../models/item.model';

interface MovieDto {
  id: string;
  title: string;
  genre?: string;
  platform?: string;
  imageLink?: string | null;
  price?: number;
  description?: string | null;
  availableInStock?: number;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class ItemService {
  private readonly API_URL = 'http://localhost:3000/movies';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Item[]> {
    return this.http.get<MovieDto[]>(this.API_URL).pipe(
      map((movies) => movies.map((movie) => this.mapToItem(movie)))
    );
  }

  getById(id: string): Observable<Item> {
    return this.http.get<MovieDto>(`${this.API_URL}/${id}`).pipe(
      map((movie) => this.mapToItem(movie))
    );
  }

  add(item: Item): Observable<Item> {
    const body = this.mapToDto(item);
    return this.http.post<MovieDto>(this.API_URL, body).pipe(
      map((movie) => this.mapToItem(movie))
    );
  }

  update(item: Item): Observable<Item> {
    const body = this.mapToDto(item);
    return this.http.put<MovieDto>(`${this.API_URL}/${item.id}`, body).pipe(
      map((movie) => this.mapToItem(movie))
    );
  }

  remove(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  private mapToItem(movie: MovieDto): Item {
    return {
      id: movie.id as any,
      title: movie.title,
      description: movie.description ?? '',
      price: movie.price ?? 0,
      stock: movie.availableInStock ?? 0,
      imageUrl: movie.imageLink ?? '',
      createdAt: movie.createdAt ?? ''
    };
  }

  private mapToDto(item: Item): Partial<MovieDto> {
  return {
    title: item.title,
    description: item.description,
    price: item.price,
    availableInStock: item.stock,
    imageLink: item.imageUrl,
    genre: 'Movie', 
    platform: 'DVD',
  };
}
}