import { Component, computed, model, output, inject } from '@angular/core';
import { ButtonModule } from '@openng/optimus-ui/button';
import { PaginaPainel, ItemPainel } from '../models/painel_usuario.model';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService } from '../../../core/auth.service';

@Component({
  selector: 'app-painel-usuario',
  standalone: true,
  imports: [ButtonModule],
  template: `
    <aside class="flex flex-col w-[230px] min-h-screen
                  bg-white border border-[#D6D6D6]
                  rounded-md px-4 py-5">

      <!-- Título -->
      <h2 class="text-xl font-bold text-[#5B00C8] mb-6 px-1 font-exo2">
        Painel de Usuário
      </h2>

      <!-- Navegação principal -->
      <nav class="flex flex-col">

        @for (item of itens(); track item.id) {
          <div class="py-1"
               [class.border-b]="item.id !== 'submissoes'"
               [class.border-[#E5E5E5]]="item.id !== 'submissoes'">

            <p-button
              [label]="item.label"
              [icon]="item.imagem ? undefined : item.icon"
              [styleClass]="
                paginaAtiva() === item.id
                  ? 'w-full !justify-start !bg-[#4B00B5] !border-[#4B00B5] !text-white !rounded-md !shadow-none !font-exo2 !font-semibold'
                  : 'w-full !justify-start !bg-transparent !border-transparent !text-black hover:!bg-[#F3E8FF] !rounded-md !shadow-none !font-exo2 !font-semibold'
              "
              (onClick)="selecionarItem(item.id)"
            >

              <ng-template #icon let-class="class">

                @if (item.imagem) {
                  <img
                    [src]="item.imagem"
                    alt=""
                    [class]="class"
                    class="w-5 h-5 object-contain transition-all"
                    [class.brightness-0]="paginaAtiva() === item.id"
                    [class.invert]="paginaAtiva() === item.id"
                  />
                } @else {
                  <i [class]="item.icon"></i>
                }

              </ng-template>

            </p-button>

            

          </div>
        }

      </nav>

      <!-- Configurações -->
      <div class="mt-auto border-t border-[#E5E5E5] pt-3">
        
        <p-button
          label="Configurações"
          [styleClass]="
            paginaAtiva() === 'configuracoes'
              ? 'w-full !justify-start !bg-[#4B00B5] !border-[#4B00B5] !text-white !rounded-md !shadow-none !font-exo2 !font-semibold'
              : 'w-full !justify-start !bg-transparent !border-transparent !text-black hover:!bg-[#F3E8FF] !rounded-md !shadow-none !font-exo2 !font-semibold'
          "
          (onClick)="selecionarItem('configuracoes')"
        >
          <ng-template #icon let-class="class">
            <img
              src="imgs/configur.png"
              alt="Configurações"
              [class]="class"
              class="w-6 h-6 object-contain transition-all"
              [class.brightness-0]="paginaAtiva() === 'configuracoes'"
              [class.invert]="paginaAtiva() === 'configuracoes'"
            />
          </ng-template>
        </p-button>

      </div>

    </aside>
  `
})
export class PainelUsuarioComponent {

  // Controla a página selecionada
  paginaAtiva = model<PaginaPainel>('perfil');

  // Permite ocultar o botão de submissões
  private authService = inject(AuthService);

  mostrarSubmissoes = computed(() =>
    this.authService.getUser()?.perfil === 'orientador'
  );

  // Informa ao componente pai qual item foi selecionado
  itemSelecionado = output<PaginaPainel>();

  // Itens exibidos na navegação
  itens = computed<ItemPainel[]>(() => {

    const itens: ItemPainel[] = [
      {
        id: 'perfil',
        label: 'Meu Perfil',
        icon: 'pi pi-user',
        imagem: 'imgs/meuperfil.png',
        rota: 'meu-perfil'
      },
      {
        id: 'projetos',
        label: 'Gerenciar Projetos',
        icon: 'pi pi-file',
        imagem: 'imgs/gerencia.png',
        rota: '/usuario/projetos'
      }
    ];

    if (this.mostrarSubmissoes()) {
      itens.push({
        id: 'submissoes',
        label: 'Submissões',
        icon: 'pi pi-upload',
        imagem: 'imgs/submit.png',
        rota: '/submissoes'
      });
    }


    return itens;
  });

  selecionarItem(item: PaginaPainel): void {
    this.paginaAtiva.set(item);
    this.itemSelecionado.emit(item);

    const itemSelecionado = this.itens()
    .find(opcao => opcao.id === item);

    if (itemSelecionado?.rota) {
      this.router.navigateByUrl(itemSelecionado.rota);
    }
  }

  private router = inject(Router);
}
