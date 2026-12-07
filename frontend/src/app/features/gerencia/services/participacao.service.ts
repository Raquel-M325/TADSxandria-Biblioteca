import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  ParticipacaoCadastro,
  ParticipacaoResposta
} from '../models/participacao.model';

import { environment } from '../../../env';

@Injectable({
  providedIn: 'root'
})
export class ParticipacaoService {

  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/projetos`;

  cadastrar(
    projetoId: number,
    etapaId: number,
    dados: ParticipacaoCadastro
  ): Observable<ParticipacaoResposta> {

    const url =
      `${this.apiUrl}/${projetoId}/etapas/${etapaId}/participacoes/`;

    return this.http.post<ParticipacaoResposta>(url, dados);
  }
}