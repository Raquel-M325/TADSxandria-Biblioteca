// pages/categoria-list/categoria-list.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { CategoriaService } from '../categoria.service';

@Component({
  selector: 'app-categoria-list',
  imports: [RouterLink],
  template: `
  <h1>Categorias</h1>

  <p><a routerLink="/categorias/cadastrar">Cadastrar Categoria</a></p>

  @if (erro()) {
    <p>{{ erro() }}</p>
  }

  <table>
    <thead>
      <tr>
        <th>Id</th>
        <th>Nome</th>
        <th>Ações</th>
      </tr>
    </thead>
    <tbody>
    @if (loading()) {
    <tr>
      <td colspan="3">Carregando...</td>
    </tr>
    } @else {
      @for (c of categorias(); track c.id) {
        <tr>
          <td>{{ c.id }}</td>
          <td>{{ c.nome }}</td>
          <td>
            <a [routerLink]="['/categorias', c.id, 'atualizar']">Editar</a>
            <button type="button" (click)="delete(c.id)">Excluir</button>
          </td>
        </tr>
      } @empty {
        <tr>
          <td colspan="3">Nenhuma categoria cadastrada.</td>
        </tr>
      }
    }
    </tbody>
  </table>
  `,
})
export class CategoriaListPage {
  private readonly service = inject(CategoriaService);

  protected readonly categorias = this.service.categorias;
  protected readonly loading = signal(true);
  protected readonly erro = signal<string | null>(null);

  constructor() {
    this.service.load().subscribe({
      next: () => this.loading.set(false),
      error: () => {
        this.loading.set(false),
        this.erro.set('Erro ao carregar categorias.')
      }
    });
  }

  protected async delete(id: number) {
    if (!confirm('Deseja realmente excluir esta categoria?')) return;

    this.erro.set(null);
    try {
      await firstValueFrom(this.service.delete(id));
    } catch {
      this.erro.set('Erro ao excluir categoria.');
    }
  }
}
