import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../env';
import { CadastraContaModel, CadastraContaSubmit } from './cadastra-conta.model';

@Injectable({
  providedIn: 'root',
})
export class CadastraContaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/usuarios/`;

  create(payload: CadastraContaSubmit): Observable<CadastraContaModel> {
    const body: CadastraContaSubmit = {
      ...payload,
      nome: payload.nome.trim(),
    };

    return this.http.post<CadastraContaModel>(this.apiUrl, body);
  }
}