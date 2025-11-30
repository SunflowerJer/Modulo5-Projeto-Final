import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface UploadResponse {
  imageUrl: string;
  path: string;
}

@Injectable({ providedIn: 'root' })
export class UploadService {
  private readonly API_URL = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  uploadImage(file: File): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('imagem', file);

    return this.http.post<UploadResponse>(`${this.API_URL}/upload`, formData);
  }
}