import { Routes } from '@angular/router';
import { LoginComponent } from './modules/login/login.component';
import { authGuard } from './core/guards/auth.guard';

// NOTA: Removemos os imports diretos de Home, Salas e Recursos para usar Lazy Loading

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },


  {
    path: 'home',
    loadComponent: () => import('./modules/home/home.component').then(m => m.HomeComponent),
    canActivate: [authGuard]
  },

  {
    path: 'recursos',
    loadComponent: () => import('./modules/recursos/recurso-list/recurso-list.component').then(m => m.RecursoListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'recursos/novo',
    loadComponent: () => import('./modules/recursos/recurso-form/recurso-form.component').then(m => m.RecursoFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'recursos/editar/:id',
    loadComponent: () => import('./modules/recursos/recurso-form/recurso-form.component').then(m => m.RecursoFormComponent),
    canActivate: [authGuard]
  },

  {
    path: 'salas',
    loadComponent: () => import('./modules/salas/sala-list/sala-list.component').then(m => m.SalaListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'salas/novo',
    loadComponent: () => import('./modules/salas/sala-form/sala-form.component').then(m => m.SalaFormComponent),
    canActivate: [authGuard]
  },
  {
    path: 'salas/editar/:id',
    loadComponent: () => import('./modules/salas/sala-form/sala-form.component').then(m => m.SalaFormComponent),
    canActivate: [authGuard]
  }
];
