import { Route } from '@angular/router';
import { Layout } from './components/layout.component';

export const LAYOUT_ROUTES: Route[] = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'emergency-room',
        children: [
          {
            path: '',
            loadComponent: () =>
              import(
                '../modules/queue-list/component/queue-list.component'
              ).then((c) => c.QueueListComponent),
          },
          {
            path: 'new',
            loadComponent: () =>
              import('../modules/intake/intake-form.component').then(
                (c) => c.IntakeFormComponent,
              ),
          },
        ],
      },
      {
        path: '**',
        redirectTo: 'emergency-room',
      },
    ],
  },
];
