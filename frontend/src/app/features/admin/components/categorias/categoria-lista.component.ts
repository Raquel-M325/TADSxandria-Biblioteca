import { Component, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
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
import { ProjetoService } from '../../services/projeto.service';
import { CategoriaAdmin } from '../../models/categoria-admin.model';
import { CategoriaAdminService } from '../../services/categoria-admin.service';

interface CategoriaComVinculos extends CategoriaAdmin {
  principais: number;
  secundarias: number;
  totalVinculos: number;
}

@Component({
  selector: 'app-categoria-admin-lista',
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
  templateUrl: './categoria-lista.component.html',
})
export class CategoriaListaComponent {
  private readonly categoriaService = inject(CategoriaAdminService);
  private readonly projetoService = inject(ProjetoService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);

  protected readonly categorias = this.categoriaService.categorias;
  protected readonly carregando = signal(true);
  protected readonly erro = signal<string | null>(null);

  protected readonly termoBusca = signal('');

  protected readonly modalFormularioVisivel = signal(false);
  protected readonly categoriaEmEdicao = signal<CategoriaAdmin | null>(null);
  protected readonly formNome = signal('');
  protected readonly erroFormulario = signal<string | null>(null);

  protected readonly categoriasEnriquecidas = computed<CategoriaComVinculos[]>(() => {
    const projetos = this.projetoService.projetos();

    return this.categorias().map((categoria) => {
      const principais = projetos.filter(
        (p) => p.categoria_principal_nome === categoria.nome,
      ).length;
      const secundarias = projetos.filter((p) =>
        p.categorias_secundarias_nomes.includes(categoria.nome),
      ).length;

      return {
        ...categoria,
        principais,
        secundarias,
        totalVinculos: principais + secundarias,
      };
    });
  });

  protected readonly categoriasFiltradas = computed(() => {
    const termo = this.termoBusca().trim().toLowerCase();
    if (!termo) return this.categoriasEnriquecidas();
    return this.categoriasEnriquecidas().filter((cat) =>
      cat.nome.toLowerCase().includes(termo),
    );
  });

  constructor() {
    this.categoriaService
      .obterTodas()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: () => this.carregando.set(false),
        error: () => {
          this.carregando.set(false);
          this.erro.set('Erro ao carregar categorias.');
        },
      });

    this.projetoService
      .obterTodos()
      .pipe(takeUntilDestroyed())
      .subscribe({ error: () => {} });
  }

  protected aoBuscar(event: Event): void {
    this.termoBusca.set((event.target as HTMLInputElement).value);
  }

  protected exportarCsvCategorias(): void {
    exportarCsv(
      'categorias-tadsxandria.csv',
      ['ID', 'Nome', 'Categoria Principal', 'Categoria Secundária', 'Total de Vínculos'],
      this.categoriasFiltradas().map((c) => [
        c.id,
        c.nome,
        c.principais,
        c.secundarias,
        c.totalVinculos,
      ]),
    );
  }

  protected abrirModalCriacao(): void {
    this.categoriaEmEdicao.set(null);
    this.formNome.set('');
    this.erroFormulario.set(null);
    this.modalFormularioVisivel.set(true);
  }

  protected abrirModalEdicao(categoria: CategoriaAdmin): void {
    this.categoriaEmEdicao.set(categoria);
    this.formNome.set(categoria.nome);
    this.erroFormulario.set(null);
    this.modalFormularioVisivel.set(true);
  }

  protected aoAlterarNome(event: Event): void {
    this.formNome.set((event.target as HTMLInputElement).value);
  }

  protected async salvarCategoria(event: Event): Promise<void> {
    event.preventDefault();
    const nome = this.formNome().trim();

    if (!nome) {
      this.erroFormulario.set('O nome da categoria é obrigatório.');
      return;
    }

    if (nome.length > 100) {
      this.erroFormulario.set('Máximo de 100 caracteres.');
      return;
    }

    this.erroFormulario.set(null);

    try {
      const editando = this.categoriaEmEdicao();
      if (editando) {
        await firstValueFrom(this.categoriaService.atualizar(editando.id, { nome }));
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: 'Categoria atualizada com sucesso.',
        });
      } else {
        await firstValueFrom(this.categoriaService.criar({ nome }));
        this.messageService.add({
          severity: 'success',
          summary: 'Sucesso',
          detail: 'Categoria cadastrada com sucesso.',
        });
      }
      this.modalFormularioVisivel.set(false);
    } catch (err: unknown) {
      const httpErr = err as HttpErrorResponse;
      const detalhe =
        httpErr?.error && typeof httpErr.error === 'object' && 'nome' in httpErr.error
          ? String((httpErr.error as { nome?: string[] }).nome?.[0] ?? '')
          : '';
      this.erroFormulario.set(detalhe || 'Erro ao salvar categoria.');
    }
  }

  protected confirmarExclusao(categoria: CategoriaAdmin): void {
    this.confirmationService.confirm({
      header: 'Confirmar exclusão',
      message: `Deseja realmente excluir a categoria "${categoria.nome}"? Esta ação não pode ser desfeita.`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Excluir',
      rejectLabel: 'Cancelar',
      acceptButtonProps: { severity: 'danger', size: 'small' },
      rejectButtonProps: { severity: 'secondary', outlined: true, size: 'small' },
      accept: () => {
        void this.executarExclusao(categoria);
      },
    });
  }

  private async executarExclusao(categoria: CategoriaAdmin): Promise<void> {
    try {
      await firstValueFrom(this.categoriaService.excluir(categoria.id));
      this.messageService.add({
        severity: 'success',
        summary: 'Categoria excluída',
        detail: `"${categoria.nome}" foi removida.`,
      });
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Erro',
        detail: 'Erro ao excluir categoria.',
      });
    }
  }
}
