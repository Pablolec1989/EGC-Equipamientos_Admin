import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Product } from './product.interface';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../interfaces/api-response';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private httpClient = inject(HttpClient);
  private apiUrl = environment.UrlApiDev;


  getProducts() : Observable<ApiResponse<Product[]>> {
    return this.httpClient.get<ApiResponse<Product[]>>(`${this.apiUrl}/products`);
  }

  createProduct(product: Product) : Observable<ApiResponse<Product>> {
    return this.httpClient.post<ApiResponse<Product>>(`${this.apiUrl}/products`, product);
  }

  editProduct(product: Product) : Observable<ApiResponse<Product>> {
    return this.httpClient.put<ApiResponse<Product>>(`${this.apiUrl}/products/${product.id}`, product);
  }

  deleteproduct(id: string) {
    return this.httpClient.delete(`${this.apiUrl}/products/${id}`);
  }


}
