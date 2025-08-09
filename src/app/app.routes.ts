import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'poll-list',
    pathMatch: 'full',
  },
  {
    path: '',
    loadComponent: () =>
      import('./shared/components/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent
      ),
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./features/home/pages/home/home.component').then(
            (m) => m.HomeComponent
          ),
      },
      {
        path: 'poll-list',
        loadComponent: () =>
          import('./features/polls/pages/polls-list/polls-list.component').then(
            (m) => m.PollsListComponent
          ),
      },
      {
        path: 'add-poll',
        loadComponent: () =>
          import('./features/polls/pages/add-poll/add-poll.component').then(
            (m) => m.AddPollComponent
          ),
      },
      {
        path: 'poll-details/:pollId',
        loadComponent: () =>
          import(
            './features/polls/pages/poll-details/poll-details.component'
          ).then((m) => m.PollDetailsComponent),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'poll-list',
  },
];
