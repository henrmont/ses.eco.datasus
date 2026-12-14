import { Route, Routes } from '@angular/router';
import { Professionals } from '../enums/professionals';
import { datasusGuard } from '../guards/datasus.guard';

const guardRoute = (
  path: string,
  loadComponent: Route['loadComponent'],
  permission: string,
  types: Professionals[]
): Route => ({
  path,
  loadComponent,
  canActivate: [datasusGuard],
  data: { permission, types },
});

export const datasusRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('../pages/index-page/index.page').then((m) => m.IndexPage),
  },
  guardRoute(
    'usuarios',
    () => import('../pages/users-page/users.page').then((m) => m.UsersPage),
    'usuário listar',
    [Professionals.ADMINISTRADOR]
  ),
  guardRoute(
    'regras',
    () => import('../pages/roles-page/roles.page').then((m) => m.RolesPage),
    'regra listar',
    [Professionals.ADMINISTRADOR]
  ),
  guardRoute(
    'sigtap',
    () => import('../pages/sigtap-page/sigtap.page').then((m) => m.SigtapPage),
    'sigtap listar',
    [Professionals.SIGTAP]
  ),
  { path: '**', redirectTo: '', pathMatch: 'full' },
];