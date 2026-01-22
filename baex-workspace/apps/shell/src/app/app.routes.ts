import { Route } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { authGuard } from '@baexpress/data-access';
import { NotFoundComponent } from '@baexpress/ui-kit';

export const appRoutes: Route[] = [
  {
    path: 'auth',
    loadChildren: () => import('auth/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        component: DashboardComponent,
      },
      {
        path: 'sample',
        loadChildren: () => import('sample/Routes').then((m) => m.remoteRoutes),
      },
      {
        path: '**',
        component: NotFoundComponent,
      },
    ],
  },
  { path: '**', redirectTo: 'auth/login' },
];
