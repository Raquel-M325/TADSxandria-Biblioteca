
import { Component, computed, effect, inject, signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import { catchError, map, of, startWith, switchMap } from "rxjs";

import { CaixaCentralComponent } from '../../features/gerencia/componentes/caixa-central.component';
import { InputComponent } from '../../features/gerencia/componentes/input.component';
import { SubmeterProjetoComponent } from '../../features/gerencia/componentes/submeter-projeto.component';
import { CancelarComponent } from '../../features/gerencia/componentes/cancelar.component';
import { PainelUsuarioComponent } from '../../features/gerencia/componentes/painel-usuario.component';
import { MigalhaDePaoComponent } from '../../features/gerencia/componentes/migalha-de-pao.component';
import { Opcao } from "../../features/gerencia/models/opcao.model";
import { AvancarEtapaComponent } from "../../features/gerencia/componentes/avancar-etapa.component";
import { SalvarAlteracoesComponent } from "../../features/gerencia/componentes/salvar-alteracoes.component";

import { ProjetoService } from "../../features/projetos/projeto.service";
import { ProjetoDetalhe } from "../../features/projetos/projeto.model";

import { PlataformaService } from "../../features/gerencia/services/plataforma.service";
import { CategoriaService } from "../../features/gerencia/services/categoria.service"; 

import { UsuarioService } from "../../features/gerencia/services/usuario.service";
import { ProjetoFacade } from "../../features/gerencia/facades/projeto.facade";
import { FormsModule } from '@angular/forms';

type Estado =
  | { tipo: 'carregando' }
  | { tipo: 'erro' }
  | { tipo: 'ok'; projeto: ProjetoDetalhe };

const ESTADO_INICIAL: Estado = { tipo: 'carregando' };

@Component({
    imports: [
        FormsModule,
        CaixaCentralComponent,
        InputComponent,
        SubmeterProjetoComponent,
        CancelarComponent,
        PainelUsuarioComponent,
        MigalhaDePaoComponent,
        AvancarEtapaComponent,
        SalvarAlteracoesComponent
    ],
    selector: 'app-gerenciar-projeto',
    templateUrl: 'gerenciar-projeto.html'
})
export class GerenciarProjetoPage {

    private readonly route = inject(ActivatedRoute);
    private readonly projetoService = inject(ProjetoService);
    projetoId = Number(this.route.snapshot.paramMap.get('projetoId'));

    protected readonly proximaEtapaId = computed(() => {
        return this.projeto()?.etapa_atual?.id ?? null;
    });

    protected readonly estado = toSignal(
        this.route.paramMap.pipe(
            map(params => Number(params.get('projetoId'))),
            switchMap(id => {
                if (!Number.isInteger(id) || id <= 0) {
                    return of<Estado>({ tipo: 'erro' });
                }

                return this.projetoService.buscar(id).pipe(
                    map((projeto): Estado => ({ tipo: 'ok', projeto })),
                    catchError(() => of<Estado>({ tipo: 'erro' })),
                    startWith<Estado>({ tipo: 'carregando' })
                );
            })
        ),
        { initialValue: ESTADO_INICIAL }
    );

    protected readonly projeto = computed(() => {
        const estado = this.estado();
        return estado.tipo === 'ok' ? estado.projeto : null;
    });

    // Opções dos campos
    plataformas: Opcao[] = [];
    categorias: Opcao[] = [];
    
    private categoriasCarregadas = signal(false);

    // Dados editáveis
    plataforma = signal<number | null>(null);
    categoria = signal<number | null>(null);

    titulo = signal('');
    descricao = signal('');
    resumo = signal('');
    dataCriacao = signal<Date | null>(null);
    colaboradores = signal<number[]>([]);
    orientador = signal<number | null>(null);

    // Arquivo novo selecionado pelo usuário
    logotipo = signal<File | null>(null);

    // URL do logotipo que já existe no servidor
    logotipoAtual = signal<string | null>(null);

    private categoriaService = inject(CategoriaService);
    private plataformaService = inject(PlataformaService);
    private usuarioService = inject(UsuarioService);
    private readonly projetoFacade = inject(ProjetoFacade);
    protected readonly carregando = this.projetoFacade.carregando;
    protected readonly sucesso = this.projetoFacade.sucesso;

    colaboradoresOpcoes: Opcao[] = [];

    constructor() {
        effect(() => {
            console.log('Constructor executado!');
            this.carregarOpcoes();
            const projeto = this.projeto();

            if (!projeto) return;

            const etapa = projeto.etapa_atual;
            // console.log('Projeto:', projeto);
            // console.log('Categoria do projeto:', projeto.categoria_principal_nome);
            // console.log('Categorias disponíveis:', this.categorias);
            // console.log('Etapa atual:', etapa);
            // console.log('Plataformas da etapa:', etapa?.plataformas);

            this.titulo.set(projeto.titulo);
            this.descricao.set(projeto.descricao);
            this.resumo.set(projeto.resumo);

            this.dataCriacao.set(this.converterData(projeto.data_criacao));

            this.logotipoAtual.set(projeto.logotipo);

            this.colaboradores.set(
                projeto.equipe_projeto.map(membro => membro.id)
            );

            this.orientador.set(etapa?.orientador ?? null);

            // O formulário atual possui apenas um campo de plataforma.
            this.plataforma.set(
                etapa?.plataformas.length === 1
                    ? etapa.plataformas[0]
                    : null
            );

            // Aguarda as categorias serem carregadas.
            if (this.categoriasCarregadas()) {
                const categoriaEncontrada = this.categorias.find(
                    opcao => opcao.nome === projeto.categoria_principal_nome
                );

                this.categoria.set(
                    categoriaEncontrada
                        ? Number(categoriaEncontrada.id)
                        : null
                );
            }
        });
    }

    private converterData(data: string): Date {
        const [ano, mes, dia] = data.slice(0, 10).split('-').map(Number);
        return new Date(ano, mes - 1, dia);
    }

    aoSelecionarItem(item: string): void {
        console.log('Item selecionado:', item);
    }


    private carregarOpcoes(): void {
        this.categoriaService.listar().subscribe({
            next: categorias => {
                console.log('Resposta da API de categorias:', categorias);
                this.categorias = categorias.map(categoria => ({
                    id: categoria.id,
                    nome: categoria.nome
                }));

                this.categoriasCarregadas.set(true);
            },
            error: erro => console.error('Erro ao carregar categorias:', erro)
        });

        this.plataformaService.listar().subscribe({
            next: plataformas => {
                this.plataformas = plataformas.map(plataforma => ({
                    id: plataforma.id,
                    nome: plataforma.nome
                }));
            },
            error: erro => console.error('Erro ao carregar plataformas:', erro)
        });

        this.usuarioService.listar().subscribe({
            next: usuarios => {
                this.colaboradoresOpcoes = usuarios
                    .filter(usuario => usuario.perfil === 'comum')
                    .map(usuario => ({
                        id: usuario.id,
                        nome: usuario.nome
                    }));
            },
            error: erro => console.error('Erro ao carregar usuários:', erro)
        });
    }

    salvarAlteracoes(): void {

        const projeto = this.projeto();

        if (!projeto) return;

        const dados = {
            titulo: this.titulo(),
            descricao: this.descricao(),
            resumo: this.resumo(),
            categoria_principal_id: this.categoria() ?? 0,
            logotipo: this.logotipo()
        };

        this.projetoFacade.atualizar(projeto.id, dados);
    }
}
