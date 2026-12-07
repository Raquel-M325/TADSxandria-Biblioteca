import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';
import { ConfirmationService, MessageService } from '@openng/optimus-ui/api';
import { ButtonModule } from '@openng/optimus-ui/button';
import { DialogModule } from '@openng/optimus-ui/dialog';
import { IconFieldModule } from '@openng/optimus-ui/iconfield';
import { InputIconModule } from '@openng/optimus-ui/inputicon';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { MessageModule } from '@openng/optimus-ui/message';
import { SelectModule } from '@openng/optimus-ui/select';
import { TableModule } from '@openng/optimus-ui/table';
import { TagModule } from '@openng/optimus-ui/tag';
import { TextareaModule } from '@openng/optimus-ui/textarea';
import { exportarCsv } from '../../../../shared/utils/csv-export.util';
import { Projeto, ProjetoAtualizarPayload } from '../../models/projeto.model';
import { ProjetoService } from '../../services/projeto.service';

const CORES_BADGE_PROJETO = [
  'bg-sky-500',
  'bg-amber-500',
  'bg-violet-600',
  'bg-teal-600',
  'bg-rose-600',
  'bg-blue-600',
] as const;

interface OpcaoCategoria {
  label: string;
  value: string;
}

@Component({
  selector: 'app-projeto-lista',
  imports: [
    FormsModule,
    ButtonModule,
    DialogModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MessageModule,
    SelectModule,
    TableModule,
    TagModule,
    TextareaModule,
  ],
  templateUrl: './projeto-lista.component.html',
})
export class ProjetoListaComponent {
  private readonly projetoService = inject(ProjetoService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);

  protected readonly projetos = this.projetoService.projetos;
  protected readonly carregando = signal(true);
  protected readonly mensagemErro = signal<string | null>(null);

  protected readonly termoBusca = signal('');
  protected readonly categoriaSelecionada = signal('todas');

  protected readonly modalDetalhesVisivel = signal(false);
  protected readonly modalEdicaoVisivel = signal(false);
  protected readonly projetoVisualizado = signal<Projeto | null>(null);
  protected readonly projetoEmEdicao = signal<Projeto | null>(null);

  protected readonly formTitulo = signal('');
  protected readonly formDescricao = signal('');
  protected readonly formResumo = signal('');
  protected readonly erroFormulario = signal<string | null>(null);

  protected readonly totalProjetos = computed(() => this.projetos().length);

  protected readonly opcoesCategoria = computed<OpcaoCategoria[]>(() => {
    const nomes = new Set<string>();
    for (const projeto of this.projetos()) {
      if (projeto.categoria_principal_nome) {
        nomes.add(projeto.categoria_principal_nome);
      }
    }
    const ordenadas = [...nomes].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    return [
      { label: 'Todas as Categorias', value: 'todas' },
      ...ordenadas.map((nome) => ({ label: nome, value: nome })),
    ];
  });

  protected readonly projetosFiltrados = computed(() => {
    const termo = this.termoBusca().trim().toLowerCase();
    const categoria = this.categoriaSelecionada();

    return this.projetos().filter((projeto) => {
      if (categoria !== 'todas' && projeto.categoria_principal_nome !== categoria) {
        return false;
      }

      if (!termo) return true;

      const campos = [
        projeto.titulo,
        projeto.usuario_nome,
        projeto.descricao,
        projeto.resumo,
        projeto.categoria_principal_nome,
      ];
      return campos.some((campo) => campo.toLowerCase().includes(termo));
    });
  });

  constructor() {
    this.projetoService
      .obterTodos()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: () => this.carregando.set(false),
        error: () => {
          this.carregando.set(false);
          this.mensagemErro.set('Não foi possível carregar os projetos.');
        },
      });
  }

  protected aoBuscar(event: Event): void {
    this.termoBusca.set((event.target as HTMLInputElement).value);
  }

  protected limparFiltros(): void {
    this.termoBusca.set('');
    this.categoriaSelecionada.set('todas');
  }

  protected corBadgeProjeto(id: number): string {
    return CORES_BADGE_PROJETO[(id - 1) % CORES_BADGE_PROJETO.length];
  }

  protected formatarAvaliacao(nota: number | null): string {
    return (nota ?? 0).toFixed(1);
  }

  protected formatarData(iso: string): string {
    const data = new Date(iso);
    if (Number.isNaN(data.getTime())) return iso;
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    return `${dia}/${mes}/${ano}`;
  }

  protected formatarNumero(valor: number): string {
    return new Intl.NumberFormat('pt-BR').format(valor);
  }

  protected exportarDados(): void {
    exportarCsv(
      'projetos-tadsxandria.csv',
      [
        'ID',
        'Projeto',
        'Orientador',
        'Categoria',
        'Etapas Associadas',
        'Avaliação',
        'Data Criação',
      ],
      this.projetosFiltrados().map((p) => [
        p.id,
        p.titulo,
        p.usuario_nome,
        p.categoria_principal_nome,
        p.etapas_associadas ?? 0,
        this.formatarAvaliacao(p.avaliacao_geral),
        this.formatarData(p.data_criacao),
      ]),
    );
  }

  protected abrirDetalhes(projeto: Projeto): void {
    this.projetoVisualizado.set(projeto);
    this.modalDetalhesVisivel.set(true);
  }

  protected abrirEdicao(projeto: Projeto): void {
    this.projetoEmEdicao.set(projeto);
    this.formTitulo.set(projeto.titulo);
    this.formDescricao.set(projeto.descricao);
    this.formResumo.set(projeto.resumo);
    this.erroFormulario.set(null);
    this.modalEdicaoVisivel.set(true);
  }

  protected aoAlterarCampoTexto(
    campo: 'titulo' | 'descricao' | 'resumo',
    event: Event,
  ): void {
    const valor = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    if (campo === 'titulo') this.formTitulo.set(valor);
    else if (campo === 'descricao') this.formDescricao.set(valor);
    else this.formResumo.set(valor);
  }

  protected async salvarEdicao(event: Event): Promise<void> {
    event.preventDefault();
    const alvo = this.projetoEmEdicao();
    if (!alvo) return;

    const titulo = this.formTitulo().trim();
    if (titulo.length < 2) {
      this.erroFormulario.set('O título do projeto deve ter ao menos 2 caracteres.');
      return;
    }

    const payload: ProjetoAtualizarPayload = {
      titulo,
      descricao: this.formDescricao().trim(),
      resumo: this.formResumo().trim(),
    };

    this.erroFormulario.set(null);

    try {
      await firstValueFrom(this.projetoService.atualizar(alvo.id, payload));
      this.modalEdicaoVisivel.set(false);
      this.messageService.add({
        severity: 'success',
        summary: 'Sucesso',
        detail: 'Projeto atualizado com sucesso.',
      });
    } catch {
      this.erroFormulario.set('Erro ao atualizar o projeto.');
    }
  }

  protected confirmarExclusao(projeto: Projeto): void {
    this.confirmationService.confirm({
      header: 'Confirmar exclusão',
      message: `Deseja realmente excluir o projeto "${projeto.titulo}"? Esta ação não pode ser desfeita.`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Excluir',
      rejectLabel: 'Cancelar',
      acceptButtonProps: { severity: 'danger', size: 'small' },
      rejectButtonProps: { severity: 'secondary', outlined: true, size: 'small' },
      accept: () => {
        void this.executarExclusao(projeto);
      },
    });
  }

  private async executarExclusao(projeto: Projeto): Promise<void> {
    try {
      await firstValueFrom(this.projetoService.excluir(projeto.id));
      this.messageService.add({
        severity: 'success',
        summary: 'Projeto excluído',
        detail: `"${projeto.titulo}" foi removido.`,
      });
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Erro',
        detail: 'Não foi possível excluir o projeto.',
      });
    }
  }
}
