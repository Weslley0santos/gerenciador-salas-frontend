import { Routes } from '@angular/router';
import { LoginComponent } from './modules/login/login.component';
import { HomeComponent } from './modules/home/home.component';
import { RecursoListComponent } from './modules/recursos/recurso-list/recurso-list.component';
import { RecursoFormComponent } from './modules/recursos/recurso-form/recurso-form.component';
import { SalaListComponent } from './modules/salas/sala-list/sala-list.component';
import { SalaFormComponent } from './modules/salas/sala-form/sala-form.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },

  { path: 'home', component: HomeComponent, canActivate: [authGuard] },

  // --- RECURSOS ---
  { path: 'recursos', component: RecursoListComponent, canActivate: [authGuard] },
  { path: 'recursos/novo', component: RecursoFormComponent, canActivate: [authGuard] },
  // Rota de Edição
  { path: 'recursos/editar/:id', component: RecursoFormComponent, canActivate: [authGuard] },

  // --- SALAS ---
  { path: 'salas', component: SalaListComponent, canActivate: [authGuard] },
  { path: 'salas/novo', component: SalaFormComponent, canActivate: [authGuard] },
  // Rota de Edição
  { path: 'salas/editar/:id', component: SalaFormComponent, canActivate: [authGuard] }
];
