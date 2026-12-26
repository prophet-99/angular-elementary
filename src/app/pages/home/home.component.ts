import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatePipe } from '@angular/common';

import { map } from 'rxjs';

import { TheMovieDbService } from '@core/services/the-movie-db.service';
import { ButtonComponent } from '@shared/components/button/button.component';
import { MovieDbThumbPipe } from '@shared/pipes/movie-db-thumb.pipe';
import { HomeMoviesComponent } from './home-movies/home-movies.component';
import { HomeReservationsComponent } from './home-reservations/home-reservations.component';

const NG_IMPORTS = [DatePipe];
const IMPORTS = [
  HomeMoviesComponent,
  HomeReservationsComponent,
  ButtonComponent,
  MovieDbThumbPipe,
];

@Component({
  selector: 'app-home',
  imports: [...NG_IMPORTS, ...IMPORTS],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  // DI
  private readonly theMovieDBService = inject(TheMovieDbService);
  // LOCAL
  private nowPlayinMovies$ = this.theMovieDBService
    .getNowPlayingMovies()
    .pipe(map(({ results }) => results[0]));
  selectedMovie = toSignal(this.nowPlayinMovies$);
}
