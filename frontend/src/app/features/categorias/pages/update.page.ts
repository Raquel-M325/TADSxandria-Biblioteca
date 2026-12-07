import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { CategoriaService } from '../categoria.service';
import { Categoria, CategoriaSubmit } from '../categoria.model';
import { CategoriaForm } from '../categoria.form';

@Component({
  selector: 'app-categoria-edit-page',
  imports: [CategoriaForm],
  template: `
    <h1>Editar categoria</h1>

    @if (erro()) {
      <p>{{ erro() }}</p>
    }

    @if (categoria(); as c) {
      <app-categoria-form
        [editingCategoria]="c"
        (save)="save($event)"
        (cancel)="cancel()"
      />
    } @else if (!erro()) {
      <p>Carregando...</p>
    }
  `,
})
export class CategoriaUpdatePage {
  private readonly router = inject(Router);
  private readonly service = inject(CategoriaService);
  readonly id = input.required<string>();
  protected readonly erro = signal<string | null>(null);
  protected readonly categoria = computed(() =>
    this.service.findById(Number(this.id())),
  );

  constructor() {
    effect(() => {
      const id = Number(this.id());
      if (!this.service.findById(id)) {
        this.service.fetchById(id).subscribe({
          error: () => this.erro.set('Categoria não encontrada.'),
        });
      }
    });
  }

  save(payload: CategoriaSubmit) {
    this.erro.set(null);
    this.service.update(Number(this.id()), payload).subscribe({
      next: () => this.router.navigate(['/categorias']),
      error: (err: HttpErrorResponse) =>
        this.erro.set(err.error?.nome?.[0] ?? 'Erro ao salvar categoria.'),
    });
  }

  cancel() {
    this.router.navigate(['/categorias']);
  }
}
