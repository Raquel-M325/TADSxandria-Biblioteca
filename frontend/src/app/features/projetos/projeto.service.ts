import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../env';
import { ConsultaProjetos, Projeto, ProjetoDetalhe } from './projeto.model';

@Injectable({
  providedIn: 'root',
})
export class ProjetoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/projetos/`;

  pesquisar(consulta: ConsultaProjetos): Observable<Projeto[]> {
    let params = new HttpParams().set('sort', consulta.sort);

    if (consulta.termos) {
      params = params.set('termos', consulta.termos);
    }
    for (const id of consulta.categorias) {
      params = params.append('categorias', id);
    }

    return this.http.get<Projeto[]>(this.apiUrl, { params });
  }

  buscar(id: number): Observable<ProjetoDetalhe> {
    return this.http.get<ProjetoDetalhe>(`${this.apiUrl}${id}/`);
  }

  /** Projetos em que o usuário participa (`GET /usuarios/{id}/projetos/`). */
  listarDoUsuario(usuarioId: number): Observable<Projeto[]> {
    return this.http.get<Projeto[]>(`${environment.apiUrl}/usuarios/${usuarioId}/projetos/`);
  }
}
