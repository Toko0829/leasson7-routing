import { Routes } from '@angular/router';
import { WeekendGuard } from './guards/weekend.guard';

import { HomeComponent } from './pages/home/home.component';
import { TodosComponent } from './pages/todos/todos.component';
import { TodoDetailsComponent } from './pages/todo-details/todo-details.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },

  { path: 'home', component: HomeComponent },
  { path: 'todos', component: TodosComponent },
  { path: 'todos/:id', component: TodoDetailsComponent },

  {
    path: 'weekend-party',
    canActivate: [WeekendGuard],
    loadComponent: () =>
      import('./pages/weekend-party/weekend-party.component').then(
        (c) => c.WeekendPartyComponent
      ),
  },

  { path: '**', redirectTo: 'home' },
];
