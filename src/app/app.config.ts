import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
// 1. Importe withInterceptors e o seu interceptor
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),

    // 2. Configure aqui:
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor]) // <--- A Mágica acontece aqui
    )
  ]
};
