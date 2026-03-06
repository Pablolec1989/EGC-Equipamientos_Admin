import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { ApiResponse } from '../../interfaces/api-response';
import { environment } from '../../environments/environment';
import { Customer } from './client.interface';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private httpClient = inject(HttpClient);
  private baseUrl = environment.UrlApiDev;

  getClients(): Observable<ApiResponse<Customer[]>> {
    return this.httpClient.get<ApiResponse<Customer[]>>(`${this.baseUrl}/customers`)
  }

  createClient(client: Customer): Observable<string> {
    return this.httpClient.post<string>(`${this.baseUrl}/customers`, client);
  }

  editClient(client: Customer): Observable<ApiResponse<void>> {
    console.log("editando cliente en service:", client);
    return this.httpClient.put<ApiResponse<void>>(`${this.baseUrl}/customers/${client.id}`, client);
  }

  deleteClient(id: string) {
    return this.httpClient.delete(`${this.baseUrl}/customers/${id}`)
  }

  //Mapper
  CustomerMap(customers: Customer[]) {
    return customers.map(customer => ({
      id: customer.id,
      name: customer.name,
      lastName: customer.lastName,
      email: customer.email,
      phoneNumber: customer.phoneNumber,
      location: {
        address: customer.location?.address,
        provincia: {
          id: customer.location?.provincia?.id,
          nombre: customer.location?.provincia?.nombre
        },
        departamento: {
          id: customer.location?.departamento?.id,
          nombre: customer.location?.departamento?.nombre
        },
        localidad: {
          id: customer.location?.localidad?.id,
          nombre: customer.location?.localidad?.nombre
        }
      }
    }))


    
  }
}

