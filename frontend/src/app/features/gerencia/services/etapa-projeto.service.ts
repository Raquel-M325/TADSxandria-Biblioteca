import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  EtapaProjetoCadastro,
  EtapaProjetoResposta,
  EtapaProjetoAtualizacao
} from '../models/etapa-projeto.model';

import { environment } from '../../../env';

@Injectable({
  providedIn: 'root'
})
export class EtapaProjetoService {

  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/projetos`;

  cadastrar(
    projetoId: number,
    dados: EtapaProjetoCadastro
  ): Observable<EtapaProjetoResposta> {

    const url = `${this.apiUrl}/${projetoId}/etapas/`;

    return this.http.post<EtapaProjetoResposta>(url, dados);
  }

  buscar(
    projetoId: number,
    etapaId: number
  ): Observable<EtapaProjetoResposta> {

    const url =
      `${this.apiUrl}/${projetoId}/etapas/${etapaId}/`;

    return this.http.get<EtapaProjetoResposta>(url);
  }

  atualizar(
    projetoId: number,
    etapaId: number,
    dados: EtapaProjetoAtualizacao
  ): Observable<EtapaProjetoResposta> {
    const url = `${this.apiUrl}/${projetoId}/etapas/${etapaId}/`;

    return this.http.patch<EtapaProjetoResposta>(url, dados);
  }
}