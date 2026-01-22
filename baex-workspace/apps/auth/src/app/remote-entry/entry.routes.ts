import { Route } from '@angular/router';
import { LoginComponent } from '@baexpress/feature-auth';

export const remoteRoutes: Route[] = [
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
