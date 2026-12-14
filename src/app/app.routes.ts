import { Routes } from '@angular/router';
import { Todo } from './todo/todo';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./welcome/welcome').then((module) => module.Welcome),
  },
  {
    path: 'todo',
    component: Todo,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
