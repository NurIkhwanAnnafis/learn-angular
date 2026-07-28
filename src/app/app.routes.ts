import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { usersResolver } from './features/users/users.resolver';

/**
 * Every route below uses loadComponent — each feature ships as its
 * own lazy chunk, fetched only when the user navigates to it. This is
 * the standalone-components replacement for lazy-loaded NgModules.
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'Home',
  },
  {
    path: 'todo',
    loadComponent: () => import('./features/todo/todo.component').then((m) => m.TodoComponent),
    title: 'Todo',
  },
  {
    path: 'users',
    loadComponent: () =>
      import('./features/users/users.component').then((m) => m.UsersComponent),
    resolve: { users: usersResolver },
    title: 'Users',
  },
  {
    path: 'profile-form',
    loadComponent: () =>
      import('./features/reactive-form/profile-form.component').then(
        (m) => m.ProfileFormComponent
      ),
    title: 'Reactive form',
  },
  {
    path: 'counter-store',
    loadComponent: () =>
      import('./features/store-demo/counter-store.component').then(
        (m) => m.CounterStoreComponent
      ),
    title: 'Signal store',
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./features/search/search.component').then((m) => m.SearchComponent),
    title: 'Search',
  },
  {
    path: 'defer-demo',
    loadComponent: () =>
      import('./features/defer-demo/defer-demo.component').then((m) => m.DeferDemoComponent),
    title: 'Defer demo',
  },
  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth-demo/login.component').then((m) => m.LoginComponent),
        title: 'Login',
      },
      {
        path: 'protected',
        loadComponent: () =>
          import('./features/auth-demo/protected.component').then(
            (m) => m.ProtectedComponent
          ),
        canActivate: [authGuard],
        title: 'Protected',
      },
    ],
  },
  { path: '**', redirectTo: 'home' },
];
