import { Component, computed, input, linkedSignal, output } from '@angular/core';
import { form, FormField, maxLength, required, submit } from '@angular/forms/signals';
import { Categoria, CategoriaSubmit } from './categoria.model';

@Component({
  selector: 'app-categoria-form',
  imports: [FormField],
  template: `
    <h2>{{ isEditing() ? 'Editar categoria' : 'Cadastrar categoria' }}</h2>

    <form (submit)="saveCategoria($event)" novalidate>
      <p>
        <label for="nome">Nome *</label><br />
        <input id="nome" type="text" [formField]="categoriaForm.nome" />
      </p>

      @if (categoriaForm.nome().touched() && categoriaForm.nome().invalid()) {
        @for (e of categoriaForm.nome().errors(); track e.kind) {
          <p>{{ e.message }}</p>
        }
      }

      <p>
        <button type="submit">Salvar</button>
        <button type="button" (click)="cancel.emit()">Cancelar</button>
      </p>
    </form>
  `,
})
export class CategoriaForm {
  readonly editingCategoria = input<Categoria | null>(null);

  readonly save = output<CategoriaSubmit>();
  readonly cancel = output<void>();

  protected readonly isEditing = computed(() => this.editingCategoria() !== null);

  private readonly categoriaModel = linkedSignal<CategoriaSubmit>(() => {
    const categoria = this.editingCategoria();
    return { nome: categoria?.nome ?? '' };
  });

  protected readonly categoriaForm = form(this.categoriaModel, (schema) => {
    required(schema.nome, { message: 'O nome é obrigatório.' });
    maxLength(schema.nome, 100, { message: 'Máximo de 100 caracteres.' });
  });

  protected saveCategoria(event: Event) {
    event.preventDefault();
    submit(this.categoriaForm, async () => {
      this.save.emit(this.categoriaModel());
    });
  }
}
