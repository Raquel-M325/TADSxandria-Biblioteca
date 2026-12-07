import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../env';
import { Avaliacao, AvaliacaoSubmit } from './avaliacao.model';

@Injectable({
  providedIn: 'root',
})
export class AvaliacaoService {
  private readonly http = inject(HttpClient);
  private readonly avaliacoesSignal = signal<Avaliacao[]>([]);
  readonly avaliacoes = this.avaliacoesSignal.asReadonly();

  load(projetoId: number): Observable<Avaliacao[]> {
    this.avaliacoesSignal.set([]);
    return this.http
      .get<Avaliacao[]>(this.urlDe(projetoId))
      .pipe(tap((avaliacoes) => this.avaliacoesSignal.set(avaliacoes)));
  }

  create(projetoId: number, dados: AvaliacaoSubmit): Observable<Avaliacao> {
    return this.http
      .post<Avaliacao>(this.urlDe(projetoId), dados)
      .pipe(tap((nova) => this.avaliacoesSignal.update((lista) => [nova, ...lista])));
  }

  private urlDe(projetoId: number): string {
    return `${environment.apiUrl}/projetos/${projetoId}/avaliacoes/`;
  }
}
