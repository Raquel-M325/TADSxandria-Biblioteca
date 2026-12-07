import { NomeIcone } from '../../shared/ui/icones';
import { FaseEtapa, StatusEtapa } from './projeto.model';

export const STATUS_VISUAL: Record<
  StatusEtapa,
  { icone: string; iconeNome: NomeIcone; cor: string; tag: string; rotulo: string }
> = {
  finalizado: {
    icone: 'pi pi-check-circle',
    iconeNome: 'iconoirCheckCircle',
    cor: 'text-success',
    tag: 'bg-positive-soft text-positive',
    rotulo: 'Finalizado',
  },
  abandonado: {
    icone: 'pi pi-times-circle',
    iconeNome: 'iconoirXmarkCircle',
    cor: 'text-danger',
    tag: 'bg-danger-soft text-alert',
    rotulo: 'Abandonado',
  },
  andamento: {
    icone: 'pi pi-clock',
    iconeNome: 'iconoirClock',
    cor: 'text-muted',
    tag: 'bg-chip text-muted',
    rotulo: 'Em andamento',
  },
};

export const FASE_VISUAL: Record<FaseEtapa, { icone: string; rotulo: string; titulo: string }> = {
  web: { icone: 'pi pi-globe', rotulo: 'PDS Web', titulo: 'Projeto de Desenvolvimento Web' },
  distribuido: {
    icone: 'pi pi-sitemap',
    rotulo: 'PDS Distribuído',
    titulo: 'Projeto de Desenvolvimento Distribuído',
  },
  corporativo: {
    icone: 'pi pi-building',
    rotulo: 'PDS Corporativo',
    titulo: 'Projeto de Desenvolvimento Corporativo',
  },
};
