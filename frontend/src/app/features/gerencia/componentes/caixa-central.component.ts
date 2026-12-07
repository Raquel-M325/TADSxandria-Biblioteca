import { Component, input } from '@angular/core';

@Component({
  selector: 'app-caixa-central',
  standalone: true,
  template: `
    <div class="w-full bg-white border border-gray-300 rounded-md shadow-[0_2px_2px_rgba(0,0,0,0.2)] p-6">

      <!-- Título -->
      <h2 class="text-2xl font-bold font-exo2 text-purple-700 mb-4">
        {{ titulo() }}
      </h2>

      <!-- Linha divisória -->
      <hr class="border-t border-gray-200">

      <!-- Conteúdo interno -->
      <div class="mt-5">
        <ng-content></ng-content>
      </div>

    </div>
  `
})
export class CaixaCentralComponent {

  titulo = input<string>('Título');

}
