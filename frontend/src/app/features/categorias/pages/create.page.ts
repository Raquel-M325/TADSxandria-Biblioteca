import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { CategoriaService } from '../categoria.service';
import { CategoriaForm } from '../categoria.form';
import { CategoriaSubmit } from '../categoria.model';

@Component({
  selector: 'app-categoria-create-page',
  imports: [CategoriaForm],
  template: `
    <h1>Nova categoria</h1>

    @if (erro()) {
      <p>{{ erro() }}</p>
    }

    <app-categoria-form (save)="save($event)" (cancel)="cancel()" />
  `,
})
export class CategoriaCreatePage {
  private readonly router = inject(Router);
  private readonly service = inject(CategoriaService);

  protected readonly erro = signal<string | null>(null);

  save(payload: CategoriaSubmit) {
    this.erro.set(null);

    this.service.create(payload).subscribe({
      next: () => this.router.navigate(['/categorias']),
      error: (err: HttpErrorResponse) =>
        this.erro.set(err.error?.nome?.[0] ?? 'Erro ao salvar categoria.'),
    });
  }

  cancel() {
    this.router.navigate(['/categorias']);
  }
}
