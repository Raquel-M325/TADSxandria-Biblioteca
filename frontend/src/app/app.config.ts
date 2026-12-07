
import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localePt from '@angular/common/locales/pt';
import {
  ApplicationConfig,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { provideIcons } from '@ng-icons/core';
import { ConfirmationService, MessageService } from '@openng/optimus-ui/api';
import { provideOptimus } from '@openng/optimus-ui/config';

import { authInterceptor } from './core/auth.interceptor';
import { routes } from './app.routes';
import { ICONES } from './shared/ui/icones';
import { TadsPreset } from './theme';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    provideHttpClient(
      withInterceptors([authInterceptor]),
    ),

    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),

    { provide: LOCALE_ID, useValue: 'pt-BR' },

    provideIcons(ICONES),

    provideOptimus({
      ripple: true,
      theme: {
        preset: TadsPreset,
        options: {
          darkModeSelector: false,
          cssLayer: {
            name: 'optimus',
            order: 'theme, base, optimus, utilities',
          },
        },
      },
      translation: {
        accept: 'Confirmar',
        reject: 'Cancelar',
        emptyMessage: 'Nenhum registro encontrado.',
        emptyFilterMessage: 'Nenhum resultado encontrado.',
        emptySearchMessage: 'Nenhum resultado encontrado.',
        aria: {
          firstPageLabel: 'Primeira página',
          lastPageLabel: 'Última página',
          nextPageLabel: 'Próxima página',
          previousPageLabel: 'Página anterior',
          rowsPerPageLabel: 'Itens por página',
          close: 'Fechar',
        },
      },
    }),

    MessageService,
    ConfirmationService,
  ],
};
