/*import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './services/auth';
import { inject } from '@angular/core';

export const filmGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth); 
  const router = inject(Router); 
  if (authService.isAdmin()) 
    return true; 
  else { 
    router.navigate(['/app-forbidden']); 
    return false; 
  }
};*/

import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './services/auth';
import { inject } from '@angular/core';

export const filmGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);

  // S'assurer que le token est chargé (cas rechargement URL directe)
  if (!authService.token) {
    authService.loadToken();
  }

  // Pas connecté → login
  if (!authService.token || authService.token === 'null') {
    router.navigate(['/login']);
    return false;
  }

  // Connecté mais pas admin → forbidden
  if (!authService.isAdmin()) {
    router.navigate(['/app-forbidden']);
    return false;
  }

  return true;
};
