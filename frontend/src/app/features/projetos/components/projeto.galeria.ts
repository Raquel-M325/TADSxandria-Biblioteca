import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { Button } from '@openng/optimus-ui/button';
import { Carousel } from '@openng/optimus-ui/carousel';
import { urlAbsoluta } from '../projeto.detalhe';

@Component({
  selector: 'app-projeto-galeria',
  imports: [Button, Carousel],
  host: { class: 'block min-w-0' },
  template: `
    <section class="min-w-0 overflow-hidden rounded-2xl border border-line bg-white p-4">
      <div class="relative min-w-0 overflow-hidden">
        @if (imagens().length > 0) {
          @for (chave of [etapaId()]; track chave) {
            <p-carousel
              [value]="imagens()"
              [numVisible]="1"
              [numScroll]="1"
              [showNavigators]="imagens().length > 1"
              [showIndicators]="imagens().length > 1"
              styleClass="w-full"
            >
              <ng-template #item let-imagem>
                <div class="flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-chip/40">
                  <img
                    [src]="imagem"
                    [alt]="'Imagem do projeto ' + titulo()"
                    class="h-full w-full object-contain"
                  />
                </div>
              </ng-template>
            </p-carousel>
          }
        } @else {
          <div
            class="flex aspect-video w-full items-center justify-center rounded-xl bg-chip text-line"
            aria-hidden="true"
          >
            <i class="pi pi-image text-6xl"></i>
          </div>
        }

      </div>

      <div class="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        @if (documento(); as doc) {
          <p-button
            label="Ler on-line"
            icon="pi pi-external-link"
            [fluid]="true"
            (onClick)="abrir(doc)"
          />
          <p-button
            label="Baixar PDF"
            icon="pi pi-download"
            variant="outlined"
            [fluid]="true"
            [loading]="baixando()"
            (onClick)="baixar(doc)"
          />
        }
        @if (repositorio(); as repo) {
          <p-button
            label="Repositório"
            icon="pi pi-github"
            variant="outlined"
            [fluid]="true"
            (onClick)="abrir(repo)"
          />
        }
        <p-button
          [label]="copiado() ? 'Link copiado!' : 'Compartilhar'"
          icon="pi pi-share-alt"
          variant="outlined"
          [fluid]="true"
          (onClick)="compartilhar()"
        />
      </div>
    </section>
  `,
})
export class ProjetoGaleria {
  readonly titulo = input.required<string>();
  readonly etapaId = input<number | null>(null);
  readonly midias = input<string[]>([]);
  readonly logotipo = input<string | null>(null);
  readonly documento = input<string | null>(null);
  readonly repositorio = input<string | null>(null);

  private readonly doc = inject(DOCUMENT);

  // Local por enquanto: a API ainda não expõe endpoint de favoritos.
  protected readonly favorito = signal(false);
  protected readonly copiado = signal(false);
  protected readonly baixando = signal(false);

  protected readonly imagens = computed(() => {
    const logotipo = this.logotipo();
    const lista = this.midias().map(urlAbsoluta);
    return lista.length > 0 ? lista : logotipo ? [urlAbsoluta(logotipo)] : [];
  });

  protected abrir(url: string): void {
    this.doc.defaultView?.open(urlAbsoluta(url), '_blank', 'noopener');
  }

  protected async baixar(url: string): Promise<void> {
    if (this.baixando()) {
      return;
    }

    const urlFinal = urlAbsoluta(url);
    this.baixando.set(true);

    try {
      const resposta = await fetch(urlFinal);
      if (!resposta.ok) {
        throw new Error(`HTTP ${resposta.status}`);
      }

      const blob = await resposta.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = this.doc.createElement('a');
      const nomeArquivo = decodeURIComponent(new URL(urlFinal).pathname.split('/').pop() || '');

      link.href = blobUrl;
      link.download = nomeArquivo || `${this.titulo()}.pdf`;
      this.doc.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(blobUrl);
    } catch {
      this.abrir(url);
    } finally {
      this.baixando.set(false);
    }
  }

  protected async compartilhar(): Promise<void> {
    const navegador = this.doc.defaultView?.navigator;
    const url = this.doc.location.href;

    if (navegador?.share) {
      try {
        await navegador.share({ title: this.titulo(), url });
      } catch {
        // compartilhamento cancelado pelo usuário
      }
      return;
    }

    await navegador?.clipboard?.writeText(url);
    this.copiado.set(true);
    setTimeout(() => this.copiado.set(false), 2000);
  }
}
