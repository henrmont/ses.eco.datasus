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

// A rota '' (/principal/datasus) não fica aqui: ela é tratada no app.routes.ts
// e abre o dashboard do DATASUS fora do DatasusLayout.
export const datasusRoutes: Routes = [
  // Página inicial do módulo, DENTRO do DatasusLayout: /principal/datasus/inicio
  {
    path: 'inicio',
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

  // URL desconhecida dentro do DATASUS volta para a página inicial do módulo
  { path: '**', redirectTo: 'inicio' },
];