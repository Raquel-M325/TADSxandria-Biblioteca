import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, forkJoin, map, of, switchMap } from 'rxjs';
import { environment } from '../../../env';
import { CategoriaAdmin } from '../models/categoria-admin.model';
import {
  AtividadeRecente,
  DashboardResumo,
  GraficoFatia,
  LogAtividadeApi,
} from '../models/dashboard.model';
import { Projeto } from '../models/projeto.model';
import { Tecnologia } from '../models/tecnologia.model';
import { Usuario } from '../models/usuario.model';

interface EtapaProjetoResumo {
  id: number;
  projeto: number;
  fase: string;
  status: 'andamento' | 'finalizado' | 'abandonado';
}

const CIRCUNFERENCIA_DONUT = 2 * Math.PI * 46;
const PALETA_ROXA = ['#4C1D95', '#6D28D9', '#8B5CF6', '#A78BFA', '#C4B5FD'];

function calcularFatias(
  itens: readonly { rotulo: string; valor: number; corGrafico: string; corLegenda: string }[],
  totalBase?: number,
): GraficoFatia[] {
  const soma = itens.reduce((acc, item) => acc + item.valor, 0);
  const divisor = totalBase && totalBase > 0 ? totalBase : soma || 1;
  const fatiasAtivas = itens.filter((item) => item.valor > 0).length;
  const espacoDivisao = fatiasAtivas > 1 ? 4 : 0;
  let offsetAcumulado = 0;

  return itens.map((item) => {
    const proporcao = soma > 0 ? item.valor / soma : 0;
    const segmento = proporcao * CIRCUNFERENCIA_DONUT;
    const comprimento =
      item.valor > 0 ? Math.max(2, segmento - espacoDivisao) : 0;
    const dashOffset =
      item.valor > 0 ? -(offsetAcumulado + espacoDivisao / 2) : 0;
    offsetAcumulado += segmento;

    return {
      rotulo: item.rotulo,
      valor: item.valor,
      percentual: Number(((item.valor / divisor) * 100).toFixed(1)),
      corGrafico: item.corGrafico,
      corLegenda: item.corLegenda,
      dashArray: `${comprimento.toFixed(1)} ${CIRCUNFERENCIA_DONUT.toFixed(1)}`,
      dashOffset: Number(dashOffset.toFixed(1)),
    };
  });
}

function formatarDataHora(iso: string): string {
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) {
    return '-';
  }

  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();
  const hora = String(data.getHours()).padStart(2, '0');
  const minuto = String(data.getMinutes()).padStart(2, '0');
  return `${dia}/${mes}/${ano} • ${hora}:${minuto}`;
}

function formatarDetalhesLog(log: LogAtividadeApi): string {
  if (log.entidade !== 'Usuario') {
    return log.detalhes;
  }

  const dados = log.dados_novos ?? log.dados_anteriores;
  const nomeBruto = dados?.['nome'];
  const nome =
    typeof nomeBruto === 'string' && nomeBruto.trim().length > 0
      ? nomeBruto.trim()
      : '-';

  return log.detalhes.replace(/^Login:[^•]*(?=\s*•|$)/, `Nome: ${nome} `).trim();
}

function mapearLogAtividade(log: LogAtividadeApi): AtividadeRecente {
  const timestamp = Date.parse(log.criado_em);

  return {
    id: log.id,
    acao: log.titulo_acao,
    tipoAcao: log.acao,
    tipoAcaoLabel: log.acao_label,
    entidade: log.entidade,
    usuario: log.usuario || '-',
    detalhes: formatarDetalhesLog(log),
    criadoEm: log.criado_em,
    dataHoraFormatada: formatarDataHora(log.criado_em),
    timestamp: Number.isNaN(timestamp) ? 0 : timestamp,
  };
}

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  obterLogs(): Observable<AtividadeRecente[]> {
    return this.http
      .get<LogAtividadeApi[]>(`${this.apiUrl}/logs/`)
      .pipe(map((logs) => logs.map(mapearLogAtividade)));
  }

  obterResumo(): Observable<DashboardResumo> {
    return forkJoin({
      usuarios: this.http.get<Usuario[]>(`${this.apiUrl}/usuarios/`),
      projetos: this.http.get<Projeto[]>(`${this.apiUrl}/projetos/`),
      categorias: this.http.get<CategoriaAdmin[]>(`${this.apiUrl}/categorias/`),
      tecnologias: this.http.get<Tecnologia[]>(`${this.apiUrl}/tecnologias/`),
      logs: this.obterLogs().pipe(catchError(() => of([] as AtividadeRecente[]))),
    }).pipe(
      switchMap(({ usuarios, projetos, categorias, tecnologias, logs }) => {
        const requisicoesEtapas = projetos.map((projeto) =>
          this.http
            .get<EtapaProjetoResumo[]>(`${this.apiUrl}/projetos/${projeto.id}/etapas/`)
            .pipe(catchError(() => of([] as EtapaProjetoResumo[]))),
        );

        const etapas$ =
          requisicoesEtapas.length > 0
            ? forkJoin(requisicoesEtapas).pipe(map((listas) => listas.flat()))
            : of([] as EtapaProjetoResumo[]);

        return etapas$.pipe(
          map((etapas) =>
            this.montarResumoApi(usuarios, projetos, categorias, tecnologias, etapas, logs),
          ),
        );
      }),
    );
  }

  private montarResumoApi(
    usuarios: Usuario[],
    projetos: Projeto[],
    categorias: CategoriaAdmin[],
    tecnologias: Tecnologia[],
    etapas: EtapaProjetoResumo[],
    logs: AtividadeRecente[],
  ): DashboardResumo {
    const totalProjetos = projetos.length;

    const contagemPorCategoria = new Map<string, number>();
    for (const projeto of projetos) {
      const nome = projeto.categoria_principal_nome || 'Sem categoria';
      contagemPorCategoria.set(nome, (contagemPorCategoria.get(nome) ?? 0) + 1);
    }

    const categoriasOrdenadas = [...contagemPorCategoria.entries()].sort(
      (a, b) => b[1] - a[1],
    );
    const topCategorias = categoriasOrdenadas.slice(0, 4);
    const outrasCategoriasTotal = categoriasOrdenadas
      .slice(4)
      .reduce((acc, [, count]) => acc + count, 0);

    const itensCategoria = [
      ...topCategorias.map(([rotulo, valor], idx) => ({
        rotulo,
        valor,
        corGrafico: PALETA_ROXA[idx] ?? '#C4B5FD',
        corLegenda: PALETA_ROXA[idx] ?? '#C4B5FD',
      })),
      ...(outrasCategoriasTotal > 0
        ? [
            {
              rotulo: 'Outras',
              valor: outrasCategoriasTotal,
              corGrafico: '#C4B5FD',
              corLegenda: '#C4B5FD',
            },
          ]
        : []),
    ];

    let emAndamento = 0;
    let finalizado = 0;
    let abandonado = 0;

    for (const etapa of etapas) {
      const status = (etapa.status ?? '').toLowerCase();
      if (status === 'finalizado') finalizado++;
      else if (status === 'abandonado') abandonado++;
      else emAndamento++;
    }

    const totalEtapas = emAndamento + finalizado + abandonado;

    return {
      totalProjetos,
      totalEtapas,
      kpis: [
        { titulo: 'Total de Usuários', valor: usuarios.length, icone: 'usuarios' },
        { titulo: 'Total de Projetos', valor: totalProjetos, icone: 'projetos' },
        { titulo: 'Total de Categorias', valor: categorias.length, icone: 'categorias' },
        { titulo: 'Total de Tecnologias', valor: tecnologias.length, icone: 'tecnologias' },
      ],
      projetosPorCategoria: calcularFatias(itensCategoria, totalProjetos),
      etapasPorStatus: calcularFatias(
        [
          {
            rotulo: 'Finalizado',
            valor: finalizado,
            corGrafico: '#22C55E',
            corLegenda: '#22C55E',
          },
          {
            rotulo: 'Abandonado',
            valor: abandonado,
            corGrafico: '#EF4444',
            corLegenda: '#EF4444',
          },
          {
            rotulo: 'Em andamento',
            valor: emAndamento,
            corGrafico: '#F59E0B',
            corLegenda: '#F59E0B',
          },
        ],
        totalEtapas,
      ),
      atividadesRecentes: logs,
    };
  }
}
