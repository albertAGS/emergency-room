import { Route } from '@angular/router';
import { Layout } from './components/layout.component';

export const LATOUT_ROUTES: Route[] = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'emergeny-room',
        children: [
          {
            path: '',
            loadComponent: () =>
              import('../modules/intake/intake-form.component').then(
                (c) => c.IntakeFormComponent,
              ),
          },
        ],
      },
      {
        path: '**',
        redirectTo: 'emergeny-room',
      },
    ],
  },
];
