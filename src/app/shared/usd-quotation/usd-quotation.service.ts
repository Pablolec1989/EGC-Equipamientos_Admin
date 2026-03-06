import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsdQuotationService {

  private apiUrl = 'https://api.exchangerate-api.com/v4/latest/USD'; // Cambia esta URL según el servicio que uses

  private httpClient = inject(HttpClient);

  getUsdQuotation(): Observable<any> {
    return this.httpClient.get<any>(this.apiUrl);
  }


}
