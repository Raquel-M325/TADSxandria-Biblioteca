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
import { exportarCsv } from '../../../../shared/utils/csv-export.util';
import { PerfilUsuario, Usuario, UsuarioSubmit } from '../../models/usuario.model';
import { UsuarioService } from '../../services/usuario.service';

type FiltroPerfil = 'todos' | PerfilUsuario;

interface OpcaoFiltro<T> {
  label: string;
  value: T;
}

@Component({
  selector: 'app-usuario-lista',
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
  ],
  templateUrl: './usuario-lista.component.html',
})
export class UsuarioListaComponent {
  private readonly usuarioService = inject(UsuarioService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);

  protected readonly usuarios = this.usuarioService.usuarios;
  protected readonly carregando = signal(true);
  protected readonly mensagemErro = signal<string | null>(null);

  protected readonly termoBusca = signal('');
  protected readonly filtroPerfil = signal<FiltroPerfil>('todos');

  protected readonly opcoesFiltroPerfil: OpcaoFiltro<FiltroPerfil>[] = [
    { label: 'Todos os Perfis', value: 'todos' },
    { label: 'Administrador', value: 'administrador' },
    { label: 'Orientador', value: 'orientador' },
    { label: 'Comum', value: 'comum' },
  ];

  protected readonly opcoesPerfilForm: OpcaoFiltro<PerfilUsuario>[] = [
    { label: 'Comum', value: 'comum' },
    { label: 'Orientador', value: 'orientador' },
    { label: 'Administrador', value: 'administrador' },
  ];

  protected readonly modalFormularioVisivel = signal(false);
  protected readonly usuarioEmEdicao = signal<Usuario | null>(null);

  protected readonly formNome = signal('');
  protected readonly formEmail = signal('');
  protected readonly formLogin = signal('');
  protected readonly formMatricula = signal('');
  protected readonly formPerfil = signal<PerfilUsuario>('comum');
  protected readonly erroFormulario = signal<string | null>(null);

  protected readonly totalUsuarios = computed(() => this.usuarios().length);

  protected readonly usuariosFiltrados = computed(() => {
    const termo = this.termoBusca().trim().toLowerCase();
    const perfil = this.filtroPerfil();

    return this.usuarios().filter((usuario) => {
      if (perfil !== 'todos' && usuario.perfil !== perfil) {
        return false;
      }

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
          this.mensagemErro.set('Não foi possível carregar os usuários.');
        },
      });
  }

  protected atualizarBusca(event: Event): void {
    this.termoBusca.set((event.target as HTMLInputElement).value);
  }

  protected aoAlterarCampoFormulario(
    campo: 'nome' | 'email' | 'login' | 'matricula',
    event: Event,
  ): void {
    const valor = (event.target as HTMLInputElement).value;
    switch (campo) {
      case 'nome':
        this.formNome.set(valor);
        break;
      case 'email':
        this.formEmail.set(valor);
        break;
      case 'login':
        this.formLogin.set(valor);
        break;
      case 'matricula':
        this.formMatricula.set(valor);
        break;
    }
  }

  protected limparFiltros(): void {
    this.termoBusca.set('');
    this.filtroPerfil.set('todos');
  }

  protected exportarDados(): void {
    exportarCsv(
      'usuarios-tadsxandria.csv',
      ['ID', 'Nome', 'Login', 'Matrícula', 'E-mail', 'Perfil'],
      this.usuariosFiltrados().map((u) => [
        u.id,
        u.nome,
        u.login ?? '',
        u.matricula ?? '',
        u.email,
        this.rotuloPerfil(u.perfil),
      ]),
    );
  }

  protected rotuloPerfil(perfil: PerfilUsuario): string {
    switch (perfil) {
      case 'administrador':
        return 'Administrador';
      case 'orientador':
        return 'Orientador';
      default:
        return 'Comum';
    }
  }

  protected severidadePerfil(perfil: PerfilUsuario): 'info' | 'secondary' | 'contrast' {
    switch (perfil) {
      case 'administrador':
        return 'contrast';
      case 'orientador':
        return 'info';
      default:
        return 'secondary';
    }
  }

  protected abrirModalEdicao(usuario: Usuario): void {
    this.usuarioEmEdicao.set(usuario);
    this.formNome.set(usuario.nome);
    this.formEmail.set(usuario.email);
    this.formLogin.set(usuario.login ?? '');
    this.formMatricula.set(usuario.matricula ?? '');
    this.formPerfil.set(usuario.perfil);
    this.erroFormulario.set(null);
    this.modalFormularioVisivel.set(true);
  }

  protected fecharModalFormulario(): void {
    this.modalFormularioVisivel.set(false);
  }

  protected async salvarUsuario(event: Event): Promise<void> {
    event.preventDefault();
    const nome = this.formNome().trim();
    const email = this.formEmail().trim();

    if (!nome || !email) {
      this.erroFormulario.set('Nome e e-mail são obrigatórios.');
      return;
    }

    const payload: UsuarioSubmit = {
      nome,
      email,
      login: this.formLogin().trim() || null,
      matricula: this.formMatricula().trim() || null,
      perfil: this.formPerfil(),
    };

    this.erroFormulario.set(null);

    try {
      const editando = this.usuarioEmEdicao();
      if (!editando) {
        return;
      }

      await firstValueFrom(this.usuarioService.atualizar(editando.id, payload));
      this.messageService.add({
        severity: 'success',
        summary: 'Sucesso',
        detail: 'Usuário atualizado com sucesso.',
      });
      this.fecharModalFormulario();
    } catch {
      this.erroFormulario.set('Erro ao salvar usuário. Verifique os dados informados.');
    }
  }

  protected confirmarExclusao(usuario: Usuario): void {
    this.confirmationService.confirm({
      header: 'Confirmar exclusão',
      message: `Deseja realmente excluir o usuário "${usuario.nome || usuario.email}"? Esta ação não pode ser desfeita.`,
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Excluir',
      rejectLabel: 'Cancelar',
      acceptButtonProps: { severity: 'danger', size: 'small' },
      rejectButtonProps: { severity: 'secondary', outlined: true, size: 'small' },
      accept: () => {
        void this.executarExclusao(usuario);
      },
    });
  }

  private async executarExclusao(usuario: Usuario): Promise<void> {
    try {
      await firstValueFrom(this.usuarioService.excluir(usuario.id));
      this.messageService.add({
        severity: 'success',
        summary: 'Usuário excluído',
        detail: `${usuario.nome || usuario.email} foi removido.`,
      });
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Erro',
        detail: 'Não foi possível excluir o usuário.',
      });
    }
  }
}
