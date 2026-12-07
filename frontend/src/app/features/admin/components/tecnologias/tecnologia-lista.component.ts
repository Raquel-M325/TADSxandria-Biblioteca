import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';
import { ConfirmationService, MessageService } from '@openng/optimus-ui/api';
import { ButtonModule } from '@openng/optimus-ui/button';
import { DialogModule } from '@openng/optimus-ui/dialog';
import { IconFieldModule } from '@openng/optimus-ui/iconfield';
import { InputIconModule } from '@openng/optimus-ui/inputicon';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { MessageModule } from '@openng/optimus-ui/message';
import { TableModule } from '@openng/optimus-ui/table';
import { TagModule } from '@openng/optimus-ui/tag';
import { exportarCsv } from '../../../../shared/utils/csv-export.util';
import { Tecnologia, TecnologiaSubmit } from '../../models/tecnologia.model';
import { TecnologiaService } from '../../services/tecnologia.service';

const ESTILOS_ICONE_TECNOLOGIA = [
  'bg-amber-50 border-amber-200/60 text-amber-600',
  'bg-sky-50 border-sky-200/60 text-sky-600',
  'bg-emerald-50 border-emerald-200/60 text-emerald-600',
  'bg-blue-50 border-blue-200/60 text-blue-600',
  'bg-cyan-50 border-cyan-200/60 text-cyan-600',
  'bg-indigo-50 border-indigo-200/60 text-indigo-600',
  'bg-rose-50 border-rose-200/60 text-rose-500',
  'bg-green-50 border-green-200/60 text-green-700',
  'bg-teal-50 border-teal-200/60 text-teal-600',
  'bg-orange-50 border-orange-200/60 text-orange-500',
] as const;

@Component({
  selector: 'app-tecnologia-lista',
  imports: [
    ButtonModule,
    DialogModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MessageModule,
    TableModule,
    TagModule,
  ],
  templateUrl: './tecnologia-lista.component.html',
})
export class TecnologiaListaComponent {
  private readonly tecnologiaService = inject(TecnologiaService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);

  protected readonly tecnologias = this.tecnologiaService.tecnologias;
  protected readonly carregando = signal(true);
  protected readonly mensagemErro = signal<string | null>(null);

  protected readonly termoBusca = signal('');

  protected readonly modalFormularioVisivel = signal(false);
  protected readonly tecnologiaEmEdicao = signal<Tecnologia | null>(null);
  protected readonly formNome = signal('');
  protected readonly formIconeArquivo = signal<File | null>(null);
  protected readonly erroFormulario = signal<string | null>(null);
  protected readonly iconesComErro = signal<ReadonlySet<number>>(new Set());

  protected readonly totalTecnologias = computed(() => this.tecnologias().length);

  protected readonly tecnologiasFiltradas = computed(() => {
    const termo = this.termoBusca().trim().toLowerCase();
    if (!termo) return this.tecnologias();
    return this.tecnologias().filter((tec) => tec.nome.toLowerCase().includes(termo));
  });

  constructor() {
    this.tecnologiaService
      .obterTodas()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: () => this.carregando.set(false),
        error: () => {
          this.carregando.set(false);
          this.mensagemErro.set('Não foi possível carregar as tecnologias.');
        },
      });
  }

  protected aoBuscar(event: Event): void {
    this.termoBusca.set((event.target as HTMLInputElement).value);
  }

  protected estiloBadgeIcone(id: number): string {
    return ESTILOS_ICONE_TECNOLOGIA[(id - 1) % ESTILOS_ICONE_TECNOLOGIA.length];
  }

  protected siglaTecnologia(nome: string): string {
    const partes = nome.trim().split(/[\s.-]+/).filter(Boolean);
    if (partes.length >= 2) {
      return `${partes[0][0]}${partes[1][0]}`.toUpperCase();
    }
    return nome.slice(0, 2);
  }

  protected aoFalharCarregamentoIcone(id: number): void {
    this.iconesComErro.update((atual) => {
      const proximo = new Set(atual);
      proximo.add(id);
      return proximo;
    });
  }

  protected iconeDisponivel(tec: Tecnologia): boolean {
    return Boolean(tec.icone) && !this.iconesComErro().has(tec.id);
  }

  protected exportarCsvTecnologias(): void {
    exportarCsv(
      'tecnologias-tadsxandria.csv',
      ['ID', 'Nome', 'Etapas Associadas'],
      this.tecnologiasFiltradas().map((t) => [
        t.id,
        t.nome,
        t.etapas_associadas ?? 0,
      ]),
    );
  }

  protected abrirModalCriacao(): void {
    this.tecnologiaEmEdicao.set(null);
    this.formNome.set('');
    this.formIconeArquivo.set(null);
    this.erroFormulario.set(null);
    this.modalFormularioVisivel.set(true);
  }

  protected abrirModalEdicao(tecnologia: Tecnologia): void {
    this.tecnologiaEmEdicao.set(tecnologia);
    this.formNome.set(tecnologia.nome);
    this.formIconeArquivo.set(null);
    this.erroFormulario.set(null);
    this.modalFormularioVisivel.set(true);
  }

  protected aoAlterarNome(event: Event): void {
    this.formNome.set((event.target as HTMLInputElement).value);
  }

  protected aoSelecionarArquivo(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.formIconeArquivo.set(input.files?.[0] ?? null);
  }

  protected async salvarTecnologia(event: Event): Promise<void> {
    event.preventDefault();
    const nome = this.formNome().trim();
    if (!nome) {
      this.erroFormulario.set('O nome da tecnologia é obrigatório.');
      return;
    }

    const payload: TecnologiaSubmit = {
      nome,
      icone: this.formIconeArquivo(),
    };

    this.erroFormulario.set(null);

    try {
      const editando = this.tecnologiaEmEdicao();
      if (editando) {
        await firstValueFrom(this.tecnologiaService.atualizar(editando.id, payload));
        this.iconesComErro.update((atual) => {
          const proximo = new Set(atual);
          proximo.delete(editando.id);
          return proximo;
        });
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: 'Tecnologia atualizada com sucesso.',
        });
      } else {
        await firstValueFrom(this.tecnologiaService.criar(payload));
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: 'Tecnologia cadastrada com sucesso.',
        });
      }
      this.modalFormularioVisivel.set(false);
    } catch {
      this.erroFormulario.set(
        'Erro ao salvar tecnologia. Verifique os dados e o ícone enviado.',
      );
    }
  }

  protected confirmarExclusao(tecnologia: Tecnologia): void {
    this.confirmationService.confirm({
      header: 'Confirmar exclusão',
      message: `Deseja realmente excluir a tecnologia "${tecnologia.nome}"? Esta ação não pode ser desfeita.`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Excluir',
      rejectLabel: 'Cancelar',
      acceptButtonProps: { severity: 'danger', size: 'small' },
      rejectButtonProps: { severity: 'secondary', outlined: true, size: 'small' },
      accept: () => {
        void this.executarExclusao(tecnologia);
      },
    });
  }

  private async executarExclusao(tecnologia: Tecnologia): Promise<void> {
    try {
      await firstValueFrom(this.tecnologiaService.excluir(tecnologia.id));
      this.messageService.add({
        severity: 'success',
        summary: 'Tecnologia excluída',
        detail: `"${tecnologia.nome}" foi removida.`,
      });
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Erro',
        detail: 'Erro ao excluir tecnologia.',
      });
    }
  }
}
