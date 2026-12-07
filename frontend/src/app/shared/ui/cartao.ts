import { Component } from '@angular/core';

/** Contêiner com borda e sombra, usado nas seções das telas. */
@Component({
  selector: 'app-cartao',
  host: { class: 'block rounded-2xl border border-line bg-white shadow-md' },
  template: `<ng-content />`,
})
export class Cartao {}
