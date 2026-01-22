import { Route } from '@angular/router';
import { MapSampleComponent } from '@baexpress/sample-mfe';

export const remoteRoutes: Route[] = [
  { path: '', component: MapSampleComponent },
  {
    path: 'map',
    component: MapSampleComponent,
  },
];
