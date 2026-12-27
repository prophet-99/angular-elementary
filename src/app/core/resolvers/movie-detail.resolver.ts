import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { catchError, of } from 'rxjs';

import { MovieDetail } from '@core/models/movie.model';
import { TheMovieDbService } from '@core/services/the-movie-db.service';

export const movieDetailResolver: ResolveFn<MovieDetail | null> = (route) => {
  const id = route.paramMap.get('id');
  if (!id || !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
    return null;
  }

  return inject(TheMovieDbService).getMovieDetail(Number(id)).pipe(
    catchError(() => of(null))
  );
};
