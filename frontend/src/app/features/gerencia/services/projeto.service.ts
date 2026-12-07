
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ProjetoCadastro, ProjetoResposta } from '../models/projeto.model';
import { environment } from '../../../env';

@Injectable({
  providedIn: 'root'
})
export class ProjetoService {

  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/projetos/`;

  cadastrar(dados: ProjetoCadastro): Observable<ProjetoResposta> {

    const formulario = new FormData();

    formulario.append('titulo', dados.titulo);
    formulario.append('descricao', dados.descricao);
    formulario.append('resumo', dados.resumo);

    formulario.append('usuario_id', String(dados.usuario_id));
    formulario.append(
      'categoria_principal_id',
      String(dados.categoria_principal_id)
    );

    if (dados.logotipo) {
      formulario.append('logotipo', dados.logotipo);
    }

    dados.categorias_secundarias_ids?.forEach(id => {
      formulario.append('categorias_secundarias_ids', String(id));
    });

    return this.http.post<ProjetoResposta>(
      this.apiUrl,
      formulario
    );
  }

    atualizar(
      projetoId: number,
      dados: Omit<ProjetoCadastro, 'usuario_id'>
    ): Observable<ProjetoResposta> {

    const formulario = new FormData();

    formulario.append('titulo', dados.titulo);
    formulario.append('descricao', dados.descricao);
    formulario.append('resumo', dados.resumo);

    formulario.append(
      'categoria_principal_id',
      String(dados.categoria_principal_id)
    );

    if (dados.logotipo) {
      formulario.append('logotipo', dados.logotipo);
    }

    dados.categorias_secundarias_ids?.forEach(id => {
      formulario.append('categorias_secundarias_ids', String(id));
    });

    return this.http.patch<ProjetoResposta>(
      `${this.apiUrl}${projetoId}/`,
      formulario
    );
  }
}
