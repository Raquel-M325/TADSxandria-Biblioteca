import { Router } from '@angular/router';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { environment } from '../../../env';

import { ProjetoService } from '../../../features/admin/services/projeto.service';
import { UsuarioService } from '../../../features/admin/services/usuario.service';
import { Usuario } from '../../../features/admin/models/usuario.model';
import { AuthService } from '../../../core/auth.service';
import { Projeto } from '../../../features/admin/models/projeto.model';

@Component({
  selector: 'app-transferir-orientacao',
  templateUrl: './transferir-orientacao.html',
  imports: [RouterLink]
})
export class TransferirOrientacaoPage implements OnInit {

  private readonly usuarioService = inject(UsuarioService);
  private readonly projetoService = inject(ProjetoService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);
private readonly apiUrl = `${environment.apiUrl}/projetos/`;
private readonly route = inject(ActivatedRoute);

projetoId = signal<number | null>(null);
etapaId = signal<number | null>(null);
  // Lista de orientadores recebidos do backend
  orientadores = signal<Usuario[]>([]);

  // Projetos em que o usuário participa
projetos = signal<Projeto[]>([]);

  // Texto digitado no campo de pesquisa
  termoDigitado = signal('');

  // Termo utilizado na pesquisa
  termoPesquisa = signal('');

  // IDs dos orientadores selecionados
  orientadoresSelecionados = signal<number[]>([]);

  // Lista de orientadores filtrada
  orientadoresFiltrados = computed(() => {

    const termo = this.termoPesquisa();

    return this.orientadores().filter((orientador) =>
      orientador.nome.toLowerCase().includes(termo)
    );

  });

  ngOnInit(): void {

    const usuarioLogado = this.authService.getUser();

    if (usuarioLogado) {

      const projetoId = Number(this.route.snapshot.queryParamMap.get('projetoId'));
      const etapaId = Number(this.route.snapshot.queryParamMap.get('etapaId'));

      if (
        !Number.isInteger(projetoId) || projetoId <= 0 ||
        !Number.isInteger(etapaId) || etapaId <= 0
      ) {
        console.error('Projeto ou etapa não informados na URL.');
        return;
      }

      this.projetoId.set(projetoId);
      this.etapaId.set(etapaId);

      this.projetoService.obterTodos().pipe(

        switchMap((projetos) => {

          if (projetos.length === 0) {
            return of([]);
          }

          const consultas = projetos.map((projeto) =>
            this.http.get<any[]>(
              `${this.apiUrl}${projeto.id}/etapas/`
            ).pipe(

              map((etapas) => ({
                projeto,
                pertenceAoOrientador: etapas.some(
                  (etapa) => etapa.orientador === usuarioLogado.id
                )
              })),

              catchError(() => of({
                projeto,
                pertenceAoOrientador: false
              }))
            )
          );

          return forkJoin(consultas).pipe(
            map((resultados) =>
              resultados
                .filter((resultado) => resultado.pertenceAoOrientador)
                .map((resultado) => resultado.projeto)
            )
          );
        })

      ).subscribe({
        next: (projetosUsuario) => {
          this.projetos.set(projetosUsuario);
          console.log('Projetos encontrados:', projetosUsuario);
        },
        error: (erro) => {
          console.error('Erro ao buscar projetos:', erro);
        }
      });
    }


    this.usuarioService.obterTodos().subscribe({
      next: (usuarios) => {
        const orientadoresCadastrados = usuarios.filter(
          (usuario) =>
            usuario.perfil === 'orientador' &&
            usuario.id !== usuarioLogado?.id
        );

        this.orientadores.set(orientadoresCadastrados);

        console.log('Orientadores disponíveis:', orientadoresCadastrados);
      },
      error: (erro) => {
        console.error('Erro ao buscar orientadores:', erro);
      }
    });

  }

  // Atualiza o texto digitado
  atualizarTermo(event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    this.termoDigitado.set(valor);
  }

  // Executa a pesquisa
  buscar(): void {
    this.termoPesquisa.set(this.termoDigitado().trim().toLowerCase());
  }

  selecionarOrientador(id: number, selecionado: boolean): void {

  if (selecionado) {
    // Permite selecionar apenas um orientador
    this.orientadoresSelecionados.set([id]);
  } else {
    this.orientadoresSelecionados.set([]);
  }

  console.log('Orientador selecionado:', this.orientadoresSelecionados());
}

  
  cancelar(): void {
    const projetoId = this.projetoId();
    const etapaId = this.etapaId();

    if (projetoId !== null && etapaId !== null) {
      this.router.navigate(['/gerencia2', projetoId, etapaId]);
    }
  }

  confirmarTransferencia(): void {

    const selecionados = this.orientadoresSelecionados();

    if (selecionados.length === 0) {
      alert('Selecione um orientador.');
      return;
    }

    const orientadorId = selecionados[0];

    // Projeto e etapa que estamos utilizando para o teste
    const projetoId = this.projetoId();
    const etapaId = this.etapaId();
    
    if (projetoId === null || etapaId === null) {
      alert('Não foi possível identificar o projeto e a etapa.');
      return;
    }

    this.projetoService.transferirOrientacao(
      projetoId,
      etapaId,
      orientadorId
    ).subscribe({

      next: (resposta) => {
        console.log('Transferência realizada:', resposta);

        alert('Orientação transferida com sucesso!');
      },

      error: (erro) => {
        console.error('Erro ao transferir orientação:', erro);

        alert(
          erro.error?.detail ||
          'Não foi possível realizar a transferência.'
        );
      }

  });
}

}