import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Plataforma } from '../models/plataforma.model';
import { environment } from '../../../env';

@Injectable({
  providedIn: 'root'
})
export class PlataformaService {

  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/plataformas/`;

  listar(): Observable<Plataforma[]> {
    return this.http.get<Plataforma[]>(this.apiUrl);
  }
}