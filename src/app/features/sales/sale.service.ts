import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../interfaces/api-response';
import { SaleRequest, SaleResponse } from './sale.interface';


@Injectable({
  providedIn: 'root'
})
export class SaleService {

  private httpClient = inject(HttpClient);
  private apiUrl = environment.UrlApiDev;

  getSales() : Observable<ApiResponse<SaleResponse[]>> {
    return this.httpClient.get<ApiResponse<SaleResponse[]>>(`${this.apiUrl}/sales`);
  }

  getSalesByFilter(
    searchTerm?: string,
    startDate?: string,
    endDate?: string) : Observable<ApiResponse<SaleResponse[]>> {

    return this.httpClient.get<ApiResponse<SaleResponse[]>>(`${this.apiUrl}/sales/filter`, {
      params: {
        searchTerm: searchTerm || '',
        startDate: startDate || '',
        endDate: endDate || '',
      }
    });
  }


  createSale(sale: SaleRequest): Observable<string> {
    console.log("venta a registrar en servicio:", sale)
    return this.httpClient.post<string>(`${this.apiUrl}/sales`, sale);
  }


}


