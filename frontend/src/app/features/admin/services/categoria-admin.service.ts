import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../env';
import { CategoriaAdmin, CategoriaAdminSubmit } from '../models/categoria-admin.model';

@Injectable({
  providedIn: 'root',
})
export class CategoriaAdminService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/categorias/`;
  private readonly categoriasSignal = signal<CategoriaAdmin[]>([]);

  readonly categorias = computed(() => this.categoriasSignal());

  obterTodas(): Observable<CategoriaAdmin[]> {
    return this.http.get<CategoriaAdmin[]>(this.apiUrl).pipe(
      tap((categorias) => this.categoriasSignal.set(categorias)),
    );
  }

  criar(payload: CategoriaAdminSubmit): Observable<CategoriaAdmin> {
    const body: CategoriaAdminSubmit = {
      nome: payload.nome.trim(),
    };

    return this.http.post<CategoriaAdmin>(this.apiUrl, body).pipe(
      tap((categoria) => {
        this.categoriasSignal.update((itens) => [...itens, categoria]);
      }),
    );
  }

  atualizar(id: number, payload: CategoriaAdminSubmit): Observable<CategoriaAdmin> {
    const body: CategoriaAdminSubmit = {
      nome: payload.nome.trim(),
    };

    return this.http.put<CategoriaAdmin>(`${this.apiUrl}${id}/`, body).pipe(
      tap((categoriaAtualizada) => {
        this.categoriasSignal.update((itens) =>
          itens.map((item) => (item.id === id ? categoriaAtualizada : item)),
        );
      }),
    );
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`).pipe(
      tap(() => {
        this.categoriasSignal.update((itens) => itens.filter((item) => item.id !== id));
      }),
    );
  }
}
