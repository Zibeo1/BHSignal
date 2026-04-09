import { Routes } from '@angular/router';

import { MapDashboardComponent } from './features/map-dashboard/map-dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: MapDashboardComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
