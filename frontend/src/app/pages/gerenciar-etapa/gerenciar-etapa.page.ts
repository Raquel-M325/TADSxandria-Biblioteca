import { Component, signal, computed, inject } from "@angular/core";
import { CaixaCentralComponent } from '../../features/gerencia/componentes/caixa-central.component';
import { InputComponent } from '../../features/gerencia/componentes/input.component';
import { SubmeterProjetoComponent } from '../../features/gerencia/componentes/submeter-projeto.component';
import { CancelarComponent } from '../../features/gerencia/componentes/cancelar.component';
import { PainelUsuarioComponent } from '../../features/gerencia/componentes/painel-usuario.component';
import { MigalhaDePaoComponent } from '../../features/gerencia/componentes/migalha-de-pao.component';
import { Opcao } from "../../features/gerencia/models/opcao.model";
import { VoltarEtapaComponent } from "../../features/gerencia/componentes/voltar-etapa.component";
import { SalvarAlteracoesComponent } from "../../features/gerencia/componentes/salvar-alteracoes.component";
import { UsuarioService } from '../../features/gerencia/services/usuario.service';
import { Usuario } from '../../features/gerencia/models/usuario.model';
import { TecnologiaService } from '../../features/tecnologias/tecnologia.service';
import { ActivatedRoute } from '@angular/router';
import { EtapaProjetoService } from '../../features/gerencia/services/etapa-projeto.service';
import { EtapaProjetoResposta } from '../../features/gerencia/models/etapa-projeto.model';
import { FormsModule } from '@angular/forms';
import { EtapaProjetoFacade } from '../../features/gerencia/facades/etapa-projeto.facade';
import { FaseProjeto, StatusEtapa, EtapaProjetoAtualizacao } from '../../features/gerencia/models/etapa-projeto.model'
import { Router } from '@angular/router';

@Component({
    standalone: true,
    imports: [FormsModule, CaixaCentralComponent, InputComponent, SubmeterProjetoComponent, CancelarComponent,
    PainelUsuarioComponent, MigalhaDePaoComponent, VoltarEtapaComponent, SalvarAlteracoesComponent],
    selector: 'app-gerenciar-etapa',
    //styleUrl: './styles.css',
    templateUrl: 'gerenciar-etapa.html'
})

export class GerenciarEtapaPage {
    aoSelecionarItem(item: string): void {
        console.log('Item selecionado:', item);
    }

    status: Opcao[] = [
      { id: 'andamento', nome: 'Andamento' },
      { id: 'finalizado', nome: 'Finalizado' },
      { id: 'abandonado', nome: 'Abandonado' }
    ];

    fase: Opcao[] = [
      { id: 'web', nome: 'Web' },
      { id: 'distribuido', nome: 'Distribuído' },
      { id: 'corporativo', nome: 'Corporativo' }
    ];

    descricaoComplementar = signal('');
    statusSelecionado = signal<StatusEtapa | null>(null);
    faseSelecionada = signal<FaseProjeto | null>(null);
    midias = signal<File | null>(null);
    documento = signal<File | null>(null);
    dataFinalizacao = signal<Date | null>(null);
    tecnologiasSelecionadas = signal<number[]>([]);
    orientadorEtapa = signal<number | null>(null);
    repositorio = signal('');

    

    private route = inject(ActivatedRoute);
    projetoId = Number(this.route.snapshot.paramMap.get('projetoId'));
    etapaId = Number(this.route.snapshot.paramMap.get('etapaId'));
    private etapaService = inject(EtapaProjetoService);
    private etapaFacade = inject(EtapaProjetoFacade);
    private router = inject(Router);

    carregando = this.etapaFacade.carregando;
    sucesso = this.etapaFacade.sucesso;
    erros = this.etapaFacade.erros;
    erroServidor = this.etapaFacade.erroServidor;

    etapa = signal<EtapaProjetoResposta | null>(null);

    private usuarioService = inject(UsuarioService);
    private tecnologiaService = inject(TecnologiaService);

    tecnologias = computed<Opcao[]>(() =>
      this.tecnologiaService.tecnologias().map(tecnologia => ({
        id: tecnologia.id,
        nome: tecnologia.nome
      }))
    );

    usuarios = signal<Usuario[]>([]);

    orientadoresOpcoes = computed<Opcao[]>(() =>
      this.usuarios()
        .filter(usuario => usuario.perfil === 'orientador')
        .map(usuario => ({
          id: usuario.id,
          nome: usuario.nome
        }))
    );

    constructor() {
        this.usuarioService.listar().subscribe({
            next: usuarios => this.usuarios.set(usuarios),
            error: erro => console.error('Erro ao carregar usuários:', erro)
        });

        this.tecnologiaService.load().subscribe({
          error: erro => console.error('Erro ao carregar tecnologias:', erro)
        });
        this.carregarEtapa();
    }

    carregarEtapa(): void {
      if (!this.projetoId || !this.etapaId) {
        console.error('IDs do projeto ou da etapa inválidos.');
        return;
      }

      this.carregando.set(true);

      this.etapaService.buscar(this.projetoId, this.etapaId).subscribe({
        next: (etapa) => {
          this.etapa.set(etapa);
          this.preencherFormulario(etapa);
          this.carregando.set(false);
        },
        error: (erro) => {
          console.error('Erro ao carregar etapa:', erro);
          this.carregando.set(false);
        }
      });
    }

    private preencherFormulario(etapa: EtapaProjetoResposta): void {
      this.descricaoComplementar.set(
        etapa.descricao_complementar ?? ''
      );

      this.statusSelecionado.set(etapa.status);
      this.faseSelecionada.set(etapa.fase);

      this.orientadorEtapa.set(etapa.orientador);

      this.tecnologiasSelecionadas.set(
        etapa.tecnologias ?? []
      );

      this.repositorio.set(
        etapa.repositorio ?? ''
      );

      this.dataFinalizacao.set(
        etapa.data_finalizacao
          ? new Date(`${etapa.data_finalizacao}T00:00:00`)
          : null
      );
    }

    salvarAlteracoes(): void {
      // const projetoId = Number(
      //   this.route.snapshot.paramMap.get('projetoId')
      // );

      // const etapaId = Number(
      //   this.route.snapshot.paramMap.get('etapaId')
      // );

      const dados: EtapaProjetoAtualizacao = {
        orientador: this.orientadorEtapa() as number,
        fase: this.faseSelecionada() as FaseProjeto,
        status: this.statusSelecionado() as StatusEtapa,
        descricao_complementar: this.descricaoComplementar(),
        tecnologias: this.tecnologiasSelecionadas(),
        data_finalizacao: this.formatarData(this.dataFinalizacao()),
        repositorio: this.repositorio()
      };

      this.etapaFacade.atualizar(this.projetoId, this.etapaId, dados);
    }

  private formatarData(data: Date | null): string | null {
    if (!data) return null;

    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const dia = String(data.getDate()).padStart(2, '0');

    return `${ano}-${mes}-${dia}`;
  }

  irParaTransferencia(): void {
    const projetoId = Number(this.route.snapshot.paramMap.get('projetoId'));
    const etapaId = Number(this.route.snapshot.paramMap.get('etapaId'));

    this.router.navigate(['/transferir-orientacao'], {
      queryParams: {
        projetoId,
        etapaId
      }
    });
  }
}