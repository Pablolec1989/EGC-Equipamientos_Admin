import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { Departamento, Localidad, Provincia } from './location.interface';
import { ApiResponse } from '../../../interfaces/api-response';

@Injectable({providedIn: 'root'})
export class LocationService {

  private http = inject(HttpClient);
  private apiUrl = environment.UrlApiDev;

  getProvincias(): Observable<ApiResponse<Provincia[]>> {
    return this.http
    .get<ApiResponse<Provincia[]>>(`${this.apiUrl}/provincias`);
  }

  getDepartamentos(provinciaId: number): Observable<ApiResponse<Departamento[]>> {
    return this.http
    .get<ApiResponse<Departamento[]>>(`${this.apiUrl}/provincias/${provinciaId}/departamentos`);
  }

  getLocalidades(departamentoId: number): Observable<ApiResponse<Localidad[]>> {
    return this.http
    .get<ApiResponse<Localidad[]>>(`${this.apiUrl}/departamentos/${departamentoId}/localidades`);
  }
}