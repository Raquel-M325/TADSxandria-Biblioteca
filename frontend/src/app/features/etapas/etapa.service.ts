import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../env';
import { EtapaDetalhe } from '../projetos/projeto.model';

export interface ParticipacaoEtapa {
  id: number;
  ativo: boolean;
  tipo: 'orientando' | 'coorientador';
  etapa_projeto: number;
  usuario: number;
  usuario_nome: string;
  usuario_email: string;
}

@Injectable({
  providedIn: 'root',
})
export class EtapaService {
  private readonly http = inject(HttpClient);

  listar(projetoId: number): Observable<EtapaDetalhe[]> {
    return this.http.get<EtapaDetalhe[]>(`${environment.apiUrl}/projetos/${projetoId}/etapas/`);
  }

  listarParticipacoes(projetoId: number, etapaId: number): Observable<ParticipacaoEtapa[]> {
    return this.http.get<ParticipacaoEtapa[]>(
      `${environment.apiUrl}/projetos/${projetoId}/etapas/${etapaId}/participacoes/`,
    );
  }
}
