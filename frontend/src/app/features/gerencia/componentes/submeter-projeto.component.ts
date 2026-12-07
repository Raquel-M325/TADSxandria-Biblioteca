import { Component, input } from '@angular/core';
import { ButtonModule } from '@openng/optimus-ui/button';

@Component({
  selector: 'app-submeter-projeto',
  standalone: true,
  imports: [ButtonModule],
  template: `

    <p-button
      label="Submeter Projeto"
      type="submit"
      [disabled]="carregando()"
      [styleClass]="
        '!bg-[#00A31E] hover:!bg-[#286D03] !border-[#63B536] !rounded-xl !font-exo2 !text-white !px-3 !py-2 transition duration-300'
      "
    >

      <ng-template #icon let-class="class">

        @if (sucesso()) {
          <img
            src="imgs/sucesso.png"
            alt="Sucesso"
            class="w-5 h-5 object-contain"
          />
        }

      </ng-template>

    </p-button>
  `
})
export class SubmeterProjetoComponent {
  sucesso = input<boolean>(false);
  carregando = input<boolean>(false);
}
