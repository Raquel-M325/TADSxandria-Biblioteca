import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ChartData, ChartOptions } from 'chart.js';
import { ButtonModule } from '@openng/optimus-ui/button';
import { ChartModule } from '@openng/optimus-ui/chart';
import { DialogModule } from '@openng/optimus-ui/dialog';
import { IconFieldModule } from '@openng/optimus-ui/iconfield';
import { InputIconModule } from '@openng/optimus-ui/inputicon';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { MessageModule } from '@openng/optimus-ui/message';
import { SelectModule } from '@openng/optimus-ui/select';
import { TableModule } from '@openng/optimus-ui/table';
import { TagModule } from '@openng/optimus-ui/tag';
import {
  AtividadeRecente,
  DashboardResumo,
  GraficoFatia,
  TipoAcaoLog,
} from '../../models/dashboard.model';
import { DashboardService } from '../../services/dashboard.service';

type FiltroTipoAcao = 'todas' | TipoAcaoLog;

interface OpcaoFiltroAcao {
  label: string;
  value: FiltroTipoAcao;
}

@Component({
  selector: 'app-dashboard',
  imports: [
    FormsModule,
    ButtonModule,
    ChartModule,
    DialogModule,
    IconFieldModule,
    InputIconModule,
    InputTextModule,
    MessageModule,
    SelectModule,
    TableModule,
    TagModule,
  ],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private readonly dashboardService = inject(DashboardService);

  protected readonly carregando = signal(true);
  protected readonly erro = signal<string | null>(null);
  protected readonly resumo = signal<DashboardResumo | null>(null);
  protected readonly atividades = signal<AtividadeRecente[]>([]);

  protected readonly modalAtividadesVisivel = signal(false);
  protected readonly termoBuscaLog = signal('');
  protected readonly filtroTipoAcao = signal<FiltroTipoAcao>('todas');

  protected readonly opcoesFiltroAcao: OpcaoFiltroAcao[] = [
    { label: 'Todas as ações', value: 'todas' },
    { label: 'Criação', value: 'criacao' },
    { label: 'Atualização', value: 'atualizacao' },
    { label: 'Remoção', value: 'remocao' },
  ];

  protected readonly opcoesDonut: ChartOptions<'doughnut'> = {
    cutout: '68%',
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  protected readonly dadosGraficoCategorias = computed<ChartData<'doughnut'>>(() =>
    this.montarDadosDonut(this.resumo()?.projetosPorCategoria ?? []),
  );

  protected readonly dadosGraficoEtapas = computed<ChartData<'doughnut'>>(() =>
    this.montarDadosDonut(this.resumo()?.etapasPorStatus ?? []),
  );

  protected readonly atividadesRecentesResumo = computed(() =>
    this.atividades().slice(0, 5),
  );

  protected readonly atividadesFiltradasModal = computed(() => {
    const termo = this.termoBuscaLog().trim().toLowerCase();
    const tipo = this.filtroTipoAcao();

    return this.atividades().filter((item) => {
      if (tipo !== 'todas' && item.tipoAcao !== tipo) {
        return false;
      }

      if (!termo) return true;

      return (
        item.acao.toLowerCase().includes(termo) ||
        item.entidade.toLowerCase().includes(termo) ||
        item.usuario.toLowerCase().includes(termo) ||
        item.detalhes.toLowerCase().includes(termo) ||
        item.dataHoraFormatada.toLowerCase().includes(termo)
      );
    });
  });

  constructor() {
    this.dashboardService
      .obterResumo()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (dados) => {
          this.resumo.set(dados);
          this.atividades.set(dados.atividadesRecentes);
          this.carregando.set(false);
        },
        error: () => {
          this.carregando.set(false);
          this.erro.set(
            'Não foi possível carregar os dados do dashboard. Verifique se a API está em execução.',
          );
        },
      });
  }

  protected iconeKpi(icone: 'usuarios' | 'projetos' | 'categorias' | 'tecnologias'): string {
    switch (icone) {
      case 'usuarios':
        return 'pi pi-users';
      case 'projetos':
        return 'pi pi-box';
      case 'categorias':
        return 'pi pi-tags';
      case 'tecnologias':
        return 'pi pi-code';
    }
  }

  protected severidadeAcao(tipo: TipoAcaoLog): 'success' | 'info' | 'danger' {
    switch (tipo) {
      case 'criacao':
        return 'success';
      case 'atualizacao':
        return 'info';
      case 'remocao':
        return 'danger';
    }
  }

  protected formatarNumero(valor: number): string {
    return new Intl.NumberFormat('pt-BR').format(valor);
  }

  protected formatarPercentual(valor: number): string {
    return valor.toFixed(1).replace('.', ',');
  }

  protected abrirModalAtividades(): void {
    this.termoBuscaLog.set('');
    this.filtroTipoAcao.set('todas');
    this.modalAtividadesVisivel.set(true);

    this.dashboardService.obterLogs().subscribe({
      next: (logs) => this.atividades.set(logs),
      error: () => {
        // Mantem os logs ja carregados no resumo
      },
    });
  }

  protected aoBuscarLog(event: Event): void {
    this.termoBuscaLog.set((event.target as HTMLInputElement).value);
  }

  private montarDadosDonut(fatias: readonly GraficoFatia[]): ChartData<'doughnut'> {
    const ativas = fatias.filter((f) => f.valor > 0);
    if (ativas.length === 0) {
      return {
        labels: ['Sem dados'],
        datasets: [
          {
            data: [1],
            backgroundColor: ['#F1F5F9'],
            borderWidth: 0,
          },
        ],
      };
    }

    return {
      labels: ativas.map((f) => f.rotulo),
      datasets: [
        {
          data: ativas.map((f) => f.valor),
          backgroundColor: ativas.map((f) => f.corGrafico),
          borderColor: '#FFFFFF',
          borderWidth: ativas.length > 1 ? 3 : 0,
          hoverOffset: 4,
        },
      ],
    };
  }
}
