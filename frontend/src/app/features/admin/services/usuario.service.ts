import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../env';
import { Usuario, UsuarioSubmit } from '../models/usuario.model';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/usuarios/`;
  private readonly usuariosSignal = signal<Usuario[]>([]);

  readonly usuarios = computed(() => this.usuariosSignal());

  obterTodos(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl).pipe(
      tap((usuarios) => this.usuariosSignal.set(usuarios)),
    );
  }

  obterPorId(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}${id}/`);
  }

  criar(payload: UsuarioSubmit): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, payload).pipe(
      tap((usuario) => {
        this.usuariosSignal.update((itens) => [...itens, usuario]);
      }),
    );
  }

  atualizar(id: number, payload: Partial<UsuarioSubmit>): Observable<Usuario> {
    return this.http.patch<Usuario>(`${this.apiUrl}${id}/`, payload).pipe(
      tap((usuarioAtualizado) => {
        this.usuariosSignal.update((itens) =>
          itens.map((item) => (item.id === id ? usuarioAtualizado : item)),
        );
      }),
    );
  }

  validarOrientador(id: number): Observable<Usuario> {
    return this.atualizar(id, {
      perfil: 'orientador',
      pendente_aprovacao_orientador: false,
    });
  }

  recusarOrientador(id: number): Observable<Usuario> {
    return this.atualizar(id, {
      pendente_aprovacao_orientador: false,
    });
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}${id}/`).pipe(
      tap(() => {
        this.usuariosSignal.update((itens) => itens.filter((item) => item.id !== id));
      }),
    );
  }
}
