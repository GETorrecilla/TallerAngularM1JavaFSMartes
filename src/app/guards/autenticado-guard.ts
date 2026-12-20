import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LLAVE_TOKEN } from '../services/auth-service';

export const autenticadoGuard: CanActivateFn = (route, state) => {
  if (localStorage.getItem(LLAVE_TOKEN)) {
    return true;
  }
  const router = inject(Router);
  return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};