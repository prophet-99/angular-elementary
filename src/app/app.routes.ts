import { Routes } from '@angular/router';
import { movieDetailResolver } from '@core/resolvers/movie-detail.resolver';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('@pages/index').then((m) => m.HomeComponent),
  },
  {
    path: 'movies/:id',
    loadComponent: () => import('./pages/movie-detail/movie-detail.component').then((m) => m.MovieDetailComponent),
    resolve: { movie: movieDetailResolver },
  },
  // {
  //   path: 'movies',
  //   loadComponent: () => import('@pages/index').then((m) => m.MoviesComponent),
  // },
  {
    path: '**',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
