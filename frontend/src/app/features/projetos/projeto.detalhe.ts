import { environment } from '../../env';

const RELATIVO = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' });
const UNIDADES: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 31_536_000],
  ['month', 2_592_000],
  ['day', 86_400],
  ['hour', 3_600],
  ['minute', 60],
];

/** Mídias vêm como caminho relativo (`/media/...`); resolve contra a origem da API. */
export function urlAbsoluta(url: string): string {
  return new URL(url, new URL(environment.apiUrl).origin).href;
}

export function paragrafos(texto: string): string[] {
  return texto
    .split(/\r?\n\s*\r?\n/)
    .map((trecho) => trecho.trim())
    .filter(Boolean);
}

export function tempoRelativo(iso: string, agora = Date.now()): string {
  const segundos = Math.round((new Date(iso).getTime() - agora) / 1000);

  for (const [unidade, base] of UNIDADES) {
    if (Math.abs(segundos) >= base) {
      return RELATIVO.format(Math.trunc(segundos / base), unidade);
    }
  }
  return 'agora mesmo';
}
