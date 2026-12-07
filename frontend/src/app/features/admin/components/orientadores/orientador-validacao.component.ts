import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';
import { ConfirmationService, MessageService } from '@openng/optimus-ui/api';
import { ButtonModule } from '@openng/optimus-ui/button';
import { IconFieldModule } from '@openng/optimus-ui/iconfield';
import { InputIconModule } from '@openng/optimus-ui/inputicon';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { MessageModule } from '@openng/optimus-ui/message';
import { SelectModule } from '@openng/optimus-ui/select';
import { TableModule } from '@openng/optimus-ui/table';
import { TagModule } from '@openng/optimus-ui/tag';
import { exportarCsv } from '../../../../shared/utils/csv-export.util';
import { Usuario } from '../../models/usuario.model';
import { UsuarioService } from '../../services/usuario.service';

type FiltroSituacao = 'todas' | 'pendente' | 'validado';

interface OpcaoSituacao {
  label: string;
  value: FiltroSituacao;
}

@Component({
  selector: 'app-orientador-validacao',
  imports: [
    FormsModule,
    ButtonModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MessageModule,
    SelectModule,
    TableModule,
    TagModule,
  ],
  templateUrl: './orientador-validacao.component.html',
})
export class OrientadorValidacaoComponent {
  private readonly usuarioService = inject(UsuarioService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);

  protected readonly carregando = signal(true);
  protected readonly mensagemErro = signal<string | null>(null);

  protected readonly termoBusca = signal('');
  protected readonly filtroSituacao = signal<FiltroSituacao>('todas');

  protected readonly opcoesSituacao: OpcaoSituacao[] = [
    { label: 'Todas as Situações', value: 'todas' },
    { label: 'Pendente', value: 'pendente' },
    { label: 'Validado', value: 'validado' },
  ];

  protected readonly orientadoresESolicitacoes = computed(() =>
    this.usuarioService
      .usuarios()
      .filter(
        (usuario) =>
          usuario.perfil === 'orientador' || Boolean(usuario.pendente_aprovacao_orientador),
      ),
  );

  protected readonly totalValidados = computed(
    () =>
      this.orientadoresESolicitacoes().filter((u) => u.perfil === 'orientador').length,
  );

  protected readonly totalPendentes = computed(
    () =>
      this.orientadoresESolicitacoes().filter((u) => Boolean(u.pendente_aprovacao_orientador))
        .length,
  );

  protected readonly registrosFiltrados = computed(() => {
    const termo = this.termoBusca().trim().toLowerCase();
    const situacao = this.filtroSituacao();

    return this.orientadoresESolicitacoes().filter((usuario) => {
      const pendente = Boolean(usuario.pendente_aprovacao_orientador);
      const validado = usuario.perfil === 'orientador' && !pendente;

      if (situacao === 'pendente' && !pendente) return false;
      if (situacao === 'validado' && !validado) return false;

      if (!termo) return true;

      const campos = [
        usuario.nome,
        usuario.email,
        usuario.login ?? '',
        usuario.matricula ?? '',
      ];
      return campos.some((campo) => campo.toLowerCase().includes(termo));
    });
  });

  constructor() {
    this.usuarioService
      .obterTodos()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: () => this.carregando.set(false),
        error: () => {
          this.carregando.set(false);
          this.mensagemErro.set('Não foi possível carregar as solicitações de orientadores.');
        },
      });
  }

  protected aoBuscar(event: Event): void {
    this.termoBusca.set((event.target as HTMLInputElement).value);
  }

  protected limparFiltros(): void {
    this.termoBusca.set('');
    this.filtroSituacao.set('todas');
  }

  protected exportarDados(): void {
    exportarCsv(
      'orientadores-tadsxandria.csv',
      ['ID', 'Nome', 'Login', 'Matrícula', 'E-mail', 'Situação'],
      this.registrosFiltrados().map((u) => [
        u.id,
        u.nome,
        u.login ?? '',
        u.matricula ?? '',
        u.email,
        u.pendente_aprovacao_orientador ? 'Pendente' : 'Validado',
      ]),
    );
  }

  protected async validarOrientador(usuario: Usuario): Promise<void> {
    try {
      await firstValueFrom(this.usuarioService.validarOrientador(usuario.id));
      this.messageService.add({
        severity: 'success',
        summary: 'Orientador validado',
        detail: `${usuario.nome || usuario.email} foi aprovado como orientador.`,
      });
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Erro',
        detail: 'Não foi possível validar o orientador.',
      });
    }
  }

  protected confirmarRecusa(usuario: Usuario): void {
    this.confirmationService.confirm({
      header: 'Recusar solicitação de orientador',
      message: `Deseja recusar a solicitação de "${usuario.nome || usuario.email}" para se tornar orientador?`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Recusar',
      rejectLabel: 'Cancelar',
      acceptButtonProps: { severity: 'danger', size: 'small' },
      rejectButtonProps: { severity: 'secondary', outlined: true, size: 'small' },
      accept: () => {
        void this.executarRecusa(usuario);
      },
    });
  }

  private async executarRecusa(usuario: Usuario): Promise<void> {
    try {
      await firstValueFrom(this.usuarioService.recusarOrientador(usuario.id));
      this.messageService.add({
        severity: 'info',
        summary: 'Solicitação recusada',
        detail: `Solicitação de ${usuario.nome || usuario.email} recusada.`,
      });
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Erro',
        detail: 'Não foi possível recusar a solicitação.',
      });
    }
  }
}
