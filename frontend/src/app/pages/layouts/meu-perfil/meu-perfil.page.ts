import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../core/auth.service';

import { UsuarioService } from '../../../features/admin/services/usuario.service';
import { Usuario } from '../../../features/admin/models/usuario.model';

import { ProjetoService } from '../../../features/admin/services/projeto.service';
import { Projeto } from '../../../features/admin/models/projeto.model';

@Component({
  selector: 'app-meu-perfil',
  imports: [RouterLink],
  templateUrl: './meu-perfil.html'

})
export class MeuPerfilPage implements OnInit {

  private readonly authService = inject(AuthService);
  private readonly usuarioService = inject(UsuarioService);
  private readonly projetoService = inject(ProjetoService);

  usuario = signal<Usuario | null>(null);
  projetos = signal<Projeto[]>([]);

  ngOnInit(): void {

    const usuarioLogado = this.authService.getUser();

    if (!usuarioLogado) {
      console.error('Nenhum usuário autenticado.');
      return;
    }

    // Busca os dados completos do usuário
    this.usuarioService.obterPorId(usuarioLogado.id).subscribe({
      next: (dados) => {
        this.usuario.set(dados);
        console.log('Dados do usuário:', dados);
      },
      error: (erro) => {
        console.error('Erro ao buscar usuário:', erro);
      }
    });

          // Busca os projetos em que o usuário participa
      this.projetoService.obterParticipados(usuarioLogado.id).subscribe({
        next: (projetosUsuario) => {
          this.projetos.set(projetosUsuario);

          console.log('Projetos que participei:', projetosUsuario);
        },
        error: (erro) => {
          console.error('Erro ao buscar projetos participados:', erro);
        }
      });
    }
  // Formata a data para o padrão brasileiro
  formatarData(data: string): string {
    return new Date(data).toLocaleDateString('pt-BR');
  }

}