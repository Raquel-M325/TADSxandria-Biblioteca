import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, forkJoin, map, of, switchMap, tap } from 'rxjs';
import { environment } from '../../../env';
import { Projeto } from '../models/projeto.model';
import { Tecnologia, TecnologiaSubmit } from '../models/tecnologia.model';

interface EtapaTecnologiaResumo {
  id: number;
  tecnologias: number[];
}

@Injectable({
  providedIn: 'root',
})
export class TecnologiaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/tecnologias/`;
  private readonly projetosApiUrl = `${environment.apiUrl}/projetos/`;
  private readonly tecnologiasSignal = signal<Tecnologia[]>([]);

  readonly tecnologias = computed(() => this.tecnologiasSignal());

  obterTodas(): Observable<Tecnologia[]> {
    return forkJoin({
      tecnologias: this.http.get<Tecnologia[]>(this.apiUrl),
      projetos: this.http
        .get<Projeto[]>(this.projetosApiUrl)
        .pipe(catchError(() => of([] as Projeto[]))),
    }).pipe(
      switchMap(({ tecnologias, projetos }) => {
        if (projetos.length === 0) {
          return of(tecnologias.map((t) => ({ ...t, etapas_associadas: 0 })));
        }

        const requisicoesEtapas = projetos.map((projeto) =>
          this.http
            .get<EtapaTecnologiaResumo[]>(`${this.projetosApiUrl}${projeto.id}/etapas/`)
            .pipe(catchError(() => of([] as EtapaTecnologiaResumo[]))),
        );

        return forkJoin(requisicoesEtapas).pipe(
          map((listasEtapas) => {
            const contagemPorTecnologia = new Map<number, number>();
            for (const etapa of listasEtapas.flat()) {
              for (const tecnologiaId of etapa.tecnologias ?? []) {
                contagemPorTecnologia.set(
                  tecnologiaId,
                  (contagemPorTecnologia.get(tecnologiaId) ?? 0) + 1,
                );
              }
            }

            return tecnologias.map((tecnologia) => ({
              ...tecnologia,
              etapas_associadas: contagemPorTecnologia.get(tecnologia.id) ?? 0,
            }));
          }),
        );
      }),
      tap((tecnologiasEnriquecidas) => this.tecnologiasSignal.set(tecnologiasEnriquecidas)),
    );
  }

  criar(payload: TecnologiaSubmit): Observable<Tecnologia> {
    const formData = new FormData();
    formData.append('nome', payload.nome.trim());
    if (payload.icone) {
      formData.append('icone', payload.icone);
    }

    return this.http.post<Tecnologia>(this.apiUrl, formData).pipe(
      map((tecnologia) => ({ ...tecnologia, etapas_associadas: 0 })),
      tap((tecnologia) => {
        this.tecnologiasSignal.update((itens) => [...itens, tecnologia]);
      }),
    );
  }

  atualizar(id: number, payload: TecnologiaSubmit): Observable<Tecnologia> {
    const formData = new FormData();
    formData.append('nome', payload.nome.trim());
    if (payload.icone) {
      formData.append('icone', payload.icone);
    }

    return this.http.patch<Tecnologia>(`${this.apiUrl}${id}/`, formData).pipe(
      tap((tecnologiaAtualizada) => {
        this.tecnologiasSignal.update((itens) =>
          itens.map((item) =>
            item.id === id
              ? { ...tecnologiaAtualizada, etapas_associadas: item.etapas_associadas ?? 0 }
              : item,
          ),
        );
      }),
    );
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`).pipe(
      tap(() => {
        this.tecnologiasSignal.update((itens) => itens.filter((item) => item.id !== id));
      }),
    );
  }
}
