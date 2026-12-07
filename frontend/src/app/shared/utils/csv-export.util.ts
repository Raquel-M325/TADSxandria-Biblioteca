export function exportarCsv(
  nomeArquivo: string,
  cabecalhos: readonly string[],
  linhas: readonly (readonly (string | number | null | undefined)[])[],
): void {
  const escaparCelula = (valor: string | number | null | undefined): string => {
    const texto = String(valor ?? '');
    if (/[",;\n\r]/.test(texto)) {
      return `"${texto.replace(/"/g, '""')}"`;
    }
    return texto;
  };

  const conteudo = [
    cabecalhos.map(escaparCelula).join(';'),
    ...linhas.map((linha) => linha.map(escaparCelula).join(';')),
  ].join('\r\n');

  const blob = new Blob([`\uFEFF${conteudo}`], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = nomeArquivo;
  link.click();
  URL.revokeObjectURL(url);
}
