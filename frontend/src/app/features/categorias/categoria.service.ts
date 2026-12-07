import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from "../../env";
import {
  Categoria,
  CategoriaSubmit
} from './categoria.model';

@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/categorias/`;
  private readonly categoriasSignal = signal<Categoria[]>([]);
  readonly categorias = computed(() => this.categoriasSignal());

  load(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiUrl).pipe(
      tap((categorias) => this.categoriasSignal.set(categorias)),
    );
  }

  create(payload: CategoriaSubmit): Observable<Categoria> {
    const body: CategoriaSubmit = {
      ...payload,
      nome: payload.nome.trim(),
    };

    return this.http.post<Categoria>(this.apiUrl, body).pipe(
      tap((categoria) =>
        this.categoriasSignal.update((items) => [...items, categoria]),
      ),
    );
  }

  update(id: number, payload: CategoriaSubmit): Observable<Categoria> {
    const body: CategoriaSubmit = {
      ...payload,
      nome: payload.nome.trim(),
    };

    return this.http.put<Categoria>(`${this.apiUrl}${id}/`, body).pipe(
      tap((updatedCategoria) =>
        this.categoriasSignal.update((items) =>
          items.map((item) =>
            item.id === id ? updatedCategoria : item,
          ),
        ),
      ),
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`).pipe(
      tap(() =>
        this.categoriasSignal.update((items) =>
          items.filter((item) => item.id !== id),
        ),
      ),
    );
  }

  findById(id: number): Categoria | undefined {
    return this.categoriasSignal().find(
      (categoria) => categoria.id === id,
    );
  }

  fetchById(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(`${this.apiUrl}${id}/`).pipe(
      tap((categoria) =>
        this.categoriasSignal.update((items) =>
          items.some((item) => item.id === id)
            ? items.map((item) => (item.id === id ? categoria : item))
            : [...items, categoria],
        ),
      ),
    );
  }
}
