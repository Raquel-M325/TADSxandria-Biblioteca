import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, forkJoin, map, of, switchMap, tap } from 'rxjs';
import { environment } from '../../../env';
import {
  Projeto,
  ProjetoAtualizarPayload,
  ProjetoFiltros,
} from '../models/projeto.model';

interface EtapaProjetoItem {
  id: number;
}
//-----------teste
interface ParticipacaoItem {
  id: number;
  ativo: boolean;
  tipo: string;
  etapa_projeto: number;
  usuario: number;
  usuario_nome: string;
  usuario_email: string;
}
//----------------
@Injectable({
  providedIn: 'root',
})
export class ProjetoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/projetos/`;
  private readonly projetosSignal = signal<Projeto[]>([]);

  readonly projetos = computed(() => this.projetosSignal());

  obterTodos(filtros?: ProjetoFiltros): Observable<Projeto[]> {
    let params = new HttpParams();
    if (filtros?.termos) {
      params = params.set('termos', filtros.termos);
    }
    if (filtros?.sort) {
      params = params.set('sort', filtros.sort);
    }
    if (filtros?.categorias?.length) {
      for (const categoriaId of filtros.categorias) {
        params = params.append('categorias', String(categoriaId));
      }
    }

    return this.http.get<Projeto[]>(this.apiUrl, { params }).pipe(
      switchMap((projetos) => {
        if (projetos.length === 0) {
          return of([] as Projeto[]);
        }

        const requisicoesEtapas = projetos.map((projeto) =>
          this.http
            .get<EtapaProjetoItem[]>(`${this.apiUrl}${projeto.id}/etapas/`)
            .pipe(
              map((etapas) => ({ ...projeto, etapas_associadas: etapas.length })),
              catchError(() => of({ ...projeto, etapas_associadas: 0 })),
            ),
        );

        return forkJoin(requisicoesEtapas);
      }),
      tap((projetos) => this.projetosSignal.set(projetos)),
    );
  }
  //--------------- teste
  obterParticipados(usuarioId: number): Observable<Projeto[]> {
    const params = new HttpParams().set('usuario', String(usuarioId));

    return this.http.get<Projeto[]>(this.apiUrl).pipe(
      switchMap((projetos) => {
        if (projetos.length === 0) {
          return of([]);
        }

        const consultas = projetos.map((projeto) =>
          this.http
            .get<EtapaProjetoItem[]>(
              `${this.apiUrl}${projeto.id}/etapas/`,
            )
            .pipe(
              switchMap((etapas) => {
                if (etapas.length === 0) {
                  return of({
                    projeto,
                    participou: false,
                  });
                }

                const consultasParticipacoes = etapas.map((etapa) =>
                  this.http
                    .get<ParticipacaoItem[]>(
                      `${this.apiUrl}${projeto.id}/etapas/${etapa.id}/participacoes/`,
                      { params },
                    )
                    .pipe(
                      map((participacoes) =>
                        participacoes.some((participacao) => participacao.ativo),
                      ),
                      catchError(() => of(false)),
                    ),
                );

                return forkJoin(consultasParticipacoes).pipe(
                  map((resultados) => ({
                    projeto,
                    participou: resultados.some(Boolean),
                  })),
                );
              }),
              catchError(() =>
                of({
                  projeto,
                  participou: false,
                }),
              ),
            ),
        );

        return forkJoin(consultas).pipe(
          map((resultados) =>
            resultados
              .filter((resultado) => resultado.participou)
              .map((resultado) => resultado.projeto),
          ),
        );
      }),
    );
  }
    transferirOrientacao(
      projetoId: number,
      etapaId: number,
      orientadorId: number
    ): Observable<EtapaProjetoItem> {
      return this.http.patch<EtapaProjetoItem>(
        `${this.apiUrl}${projetoId}/etapas/${etapaId}/`,
        {
          orientador: orientadorId
        }
      );
    }
//-----------------------teste
  atualizar(id: number, payload: ProjetoAtualizarPayload): Observable<Projeto> {
    return this.http.patch<Projeto>(`${this.apiUrl}${id}/`, payload).pipe(
      tap((projetoAtualizado) => {
        this.projetosSignal.update((itens) =>
          itens.map((item) =>
            item.id === id
              ? { ...projetoAtualizado, etapas_associadas: item.etapas_associadas ?? 0 }
              : item,
          ),
        );
      }),
    );
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`).pipe(
      tap(() => {
        this.projetosSignal.update((itens) => itens.filter((item) => item.id !== id));
      }),
    );
  }
}
