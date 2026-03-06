import { Routes } from '@angular/router';
import { DashboardComponent } from './Layout/pages/dashboard/dashboard.component';

export const routes: Routes = [
  // {
  //   path: '',
  //   component: LoginComponent,
  //   pathMatch: 'full'
  // }
  {
    path: '',
    component: DashboardComponent,
    pathMatch: 'full'
  },
  {
    path: 'pages',
    loadChildren: () => import('./Layout/layout.routes.js')
  },
  {
    path: '**',
    redirectTo: '',
  }
];
