import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from './auth.service';

export const orientadorGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  if (authService.getUser()?.perfil === 'orientador') {
    return true;
  }

  return router.createUrlTree(['/login'], {
    queryParams: {
      mensagem: 'Você precisa ser orientador para acessar esta página.'
    }
  });
};