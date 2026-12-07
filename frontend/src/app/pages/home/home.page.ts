import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of, startWith } from 'rxjs';
import { Projeto } from '../../features/projetos/projeto.model';
import { urlAbsoluta } from '../../features/projetos/projeto.detalhe';
import { ProjetoService } from '../../features/projetos/projeto.service';

type EstadoProjetos =
  | { tipo: 'carregando' }
  | { tipo: 'erro' }
  | { tipo: 'ok'; projetos: Projeto[] };

const ESTADO_INICIAL: EstadoProjetos = { tipo: 'carregando' };
const LIMITE_PROJETOS = 5;

@Component({
  selector: 'app-home',
  imports: [DecimalPipe, RouterLink],
  templateUrl: 'home.html',
})
export class HomePage {
  private readonly projetoService = inject(ProjetoService);

  protected readonly estadoProjetos = toSignal(
    this.projetoService
      .pesquisar({ termos: '', categorias: [], sort: 'avaliacao' })
      .pipe(
        map(
          (projetos): EstadoProjetos => ({
            tipo: 'ok',
            projetos: projetos.slice(0, LIMITE_PROJETOS),
          }),
        ),
        catchError(() => of<EstadoProjetos>({ tipo: 'erro' })),
        startWith(ESTADO_INICIAL),
      ),
    { initialValue: ESTADO_INICIAL },
  );

  protected readonly url = urlAbsoluta;

  protected rolarProjetos(trilho: HTMLElement, direcao: -1 | 1): void {
    trilho.scrollBy({
      left: trilho.clientWidth * 0.85 * direcao,
      behavior: 'smooth',
    });
  }
}
