import { Component, signal, output } from '@angular/core';
import { ButtonModule } from '@openng/optimus-ui/button';

@Component({
  selector: 'app-cancelar',
  standalone: true,
  imports: [ButtonModule],
  template: `

    <p-button
      label="Cancelar"
      type="button"
      styleClass="!bg-[#DD1B1B] hover:!bg-[#800101] !border-[#DD1B1B] !rounded-xl !font-exo2 !text-white !px-3 !py-2 transition duration-300"
      (onClick)="cancelar()"
    >

      <ng-template #icon let-class="class">

      
        <img
          src="imgs/cancelar.png"
          alt="Cancelado"
          class="w-5 h-5 object-contain"
        />
        

      </ng-template>

    </p-button>
  `
})
export class CancelarComponent {
  cancela = signal<boolean>(false);
  aoCancelar = output<void>();

  cancelar(): void {
    this.cancela.set(true);
    this.aoCancelar.emit();
  }

}
