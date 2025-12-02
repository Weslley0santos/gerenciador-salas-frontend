import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  // Injeta as dependências (NOVO Padrão Angular 17+)
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLogged()) {
    return true; // Usuário logado, pode passar
  } else {
    router.navigate(['/login']); // Não logado, manda pro login
    return false;
  }
};
