import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from '@openng/optimus-ui/button';

@Component({
  selector: 'app-voltar-etapa',
  standalone: true,
  imports: [ButtonModule],
  template: `
    <p-button
      label="Voltar"
      icon="pi pi-arrow-left"
      severity="success"
      [outlined]="true"
      [styleClass]="
        '!bg-white !border-[#B7E4A8] !text-[#59B52D] ' +
        'hover:!bg-[#F3FBEF] !rounded-md !shadow-none ' +
        '!font-exo2 !font-semibold'
      "
      (onClick)="voltar()"
    />
  `
})
export class VoltarEtapaComponent {

  private router = inject(Router);

  projetoId = input.required<number>();
  etapaId = input.required<number>();

  voltar(): void {
    this.router.navigate([
      '/gerencia',
      this.projetoId()
    ]);
  }
}