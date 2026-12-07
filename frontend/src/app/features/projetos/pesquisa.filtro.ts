import { ParamMap, Params } from '@angular/router';
import { Categoria } from '../categorias/categoria.model';
import { Plataforma } from '../plataformas/plataforma.model';
import { Tecnologia } from '../tecnologias/tecnologia.model';
import { OrdenacaoProjeto, Projeto, StatusEtapa } from './projeto.model';

export const TAMANHO_PAGINA = 5;

export const ORDENACOES: { valor: OrdenacaoProjeto; rotulo: string }[] = [
  { valor: 'recentes', rotulo: 'Publicação - Mais Novos' },
  { valor: 'antigos', rotulo: 'Publicação - Mais Antigos' },
  { valor: 'avaliacao', rotulo: 'Avaliação' },
];

const STATUS: { valor: StatusEtapa; rotulo: string }[] = [
  { valor: 'andamento', rotulo: 'Em andamento' },
  { valor: 'finalizado', rotulo: 'Finalizado' },
  { valor: 'abandonado', rotulo: 'Abandonado' },
];

/** Filtros multi-seleção, todos guardados como string (vêm da query string). */
export interface Selecao {
  categorias: string[];
  anos: string[];
  plataformas: string[];
  status: string[];
  tecnologias: string[];
}

export interface FiltroPesquisa extends Selecao {
  termos: string;
  sort: OrdenacaoProjeto;
  page: number;
}

export type GrupoFiltro = keyof Selecao;

export interface OpcaoFiltro {
  valor: string;
  rotulo: string;
  total: number;
}

export type OpcoesFiltro = Record<GrupoFiltro, OpcaoFiltro[]>;

export const SELECAO_VAZIA: Selecao = {
  categorias: [],
  anos: [],
  plataformas: [],
  status: [],
  tecnologias: [],
};

export function selecaoDe(filtro: Selecao): Selecao {
  return {
    categorias: filtro.categorias,
    anos: filtro.anos,
    plataformas: filtro.plataformas,
    status: filtro.status,
    tecnologias: filtro.tecnologias,
  };
}

export function lerFiltro(params: ParamMap): FiltroPesquisa {
  const sort = params.get('sort');

  return {
    termos: params.get('termos') ?? '',
    sort: ORDENACOES.find((o) => o.valor === sort)?.valor ?? 'recentes',
    categorias: params.getAll('categorias'),
    anos: params.getAll('anos'),
    plataformas: params.getAll('plataformas'),
    status: params.getAll('status'),
    tecnologias: params.getAll('tecnologias'),
    page: Math.max(1, Number(params.get('page')) || 1),
  };
}

/** Valores padrão viram `null` para não poluir a URL. */
export function paraQueryParams(filtro: FiltroPesquisa): Params {
  const lista = (valores: string[]) => (valores.length ? valores : null);

  return {
    termos: filtro.termos || null,
    sort: filtro.sort === 'recentes' ? null : filtro.sort,
    categorias: lista(filtro.categorias),
    anos: lista(filtro.anos),
    plataformas: lista(filtro.plataformas),
    status: lista(filtro.status),
    tecnologias: lista(filtro.tecnologias),
    page: filtro.page > 1 ? filtro.page : null,
  };
}

export function dataPublicacao(projeto: Projeto): string {
  return projeto.etapa_atual?.data_publicacao ?? projeto.data_criacao;
}

function anoDe(projeto: Projeto): string {
  return String(new Date(dataPublicacao(projeto)).getFullYear());
}

function corresponde(selecionados: string[], valores: (string | number)[]): boolean {
  return selecionados.length === 0 || valores.some((valor) => selecionados.includes(String(valor)));
}

/** Aplica os filtros que a API não oferece (ano, plataforma, status e tecnologia). */
export function filtrarProjetos(projetos: Projeto[], filtro: FiltroPesquisa): Projeto[] {
  return projetos.filter((projeto) => {
    const etapa = projeto.etapa_atual;

    return (
      corresponde(filtro.anos, [anoDe(projeto)]) &&
      corresponde(filtro.status, etapa ? [etapa.status] : []) &&
      corresponde(filtro.plataformas, etapa?.plataformas ?? []) &&
      corresponde(filtro.tecnologias, etapa?.tecnologias ?? [])
    );
  });
}

/** Opções de cada grupo, com a quantidade de resultados da busca atual. */
export function montarOpcoes(
  projetos: Projeto[],
  categorias: Categoria[],
  plataformas: Plataforma[],
  tecnologias: Tecnologia[],
): OpcoesFiltro {
  const total = (predicado: (projeto: Projeto) => boolean) => projetos.filter(predicado).length;
  const anos = [...new Set(projetos.map(anoDe))].sort().reverse();

  return {
    anos: anos.map((ano) => ({
      valor: ano,
      rotulo: ano,
      total: total((p) => anoDe(p) === ano),
    })),
    categorias: categorias.map((c) => ({
      valor: String(c.id),
      rotulo: c.nome,
      total: total((p) =>
        [p.categoria_principal_nome, ...p.categorias_secundarias_nomes].includes(c.nome),
      ),
    })),
    plataformas: plataformas.map((x) => ({
      valor: String(x.id),
      rotulo: x.nome,
      total: total((p) => p.etapa_atual?.plataformas.includes(x.id) ?? false),
    })),
    status: STATUS.map((s) => ({
      valor: s.valor,
      rotulo: s.rotulo,
      total: total((p) => p.etapa_atual?.status === s.valor),
    })),
    tecnologias: tecnologias.map((t) => ({
      valor: String(t.id),
      rotulo: t.nome,
      total: total((p) => p.etapa_atual?.tecnologias.includes(t.id) ?? false),
    })),
  };
}
