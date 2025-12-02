import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  // 1. Pega o token salvo no navegador
  const token = localStorage.getItem('auth_token');

  // 2. Se o token existir, clona a requisição e adiciona o cabeçalho
  if (token) {
    const clonedRequest = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(clonedRequest);
  }

  // 3. Se não tiver token (ex: tela de login), manda a requisição original
  return next(req);
};
