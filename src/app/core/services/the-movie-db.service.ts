import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { defer, Observable, of, tap } from 'rxjs';

import {
  type MovieDetail,
  type MovieDbNowPlayingResponse,
  type MovieDbResponse,
} from '@core/models/movie.model';
import { environment } from '@environments/environment.development';

const CACHE_DURATION = 24 * 60 * 60 * 1000;
const CACHE_PREFIX = 'movie-db:v1:';

interface CacheEntry<T> {
  savedAt: number;
  data: T;
}

@Injectable({
  providedIn: 'root',
})
export class TheMovieDbService {
  private readonly http = inject(HttpClient);
  readonly baseURL = `${environment.baseApiUrlTheMovieDB}/movie`;

  getMovieDetail(id: number): Observable<MovieDetail> {
    const url = `${this.baseURL}/${id}?language=es-ES`;
    return this.getCached(url, (data): data is MovieDetail => {
      if (!data || typeof data !== 'object') return false;
      const movie = data as Partial<MovieDetail>;
      return movie.id === id && typeof movie.title === 'string' &&
        typeof movie.original_title === 'string' && typeof movie.overview === 'string' &&
        (typeof movie.poster_path === 'string' || movie.poster_path === null) &&
        typeof movie.release_date === 'string' &&
        (typeof movie.runtime === 'number' || movie.runtime === null) &&
        typeof movie.vote_average === 'number' && typeof movie.vote_count === 'number' &&
        Array.isArray(movie.genres) && movie.genres.every(
          (genre) => genre && typeof genre.id === 'number' && typeof genre.name === 'string'
        );
    });
  }

  getNowPlayingMovies(): Observable<MovieDbNowPlayingResponse> {
    return this.http.get<MovieDbNowPlayingResponse>(
      `${this.baseURL}/now_playing?language=es-ES&page=1`
    );
  }

  getPopularMovies(page = 1): Observable<MovieDbResponse> {
    const url = `${this.baseURL}/popular?language=es-ES&page=${page}`;
    return this.getCached(url, (data): data is MovieDbResponse => {
      if (!data || typeof data !== 'object') return false;
      const response = data as Partial<MovieDbResponse>;
      return response.page === page && typeof response.total_pages === 'number' &&
        typeof response.total_results === 'number' && Array.isArray(response.results) &&
        response.results.every((movie) => movie && typeof movie.id === 'number' &&
          typeof movie.title === 'string' && typeof movie.popularity === 'number' &&
          typeof movie.release_date === 'string' &&
          (typeof movie.poster_path === 'string' || movie.poster_path === null));
    });
  }

  private getCached<T>(url: string, isValid: (data: unknown) => data is T): Observable<T> {
    return defer(() => {
      const key = `${CACHE_PREFIX}${url}`;
      const cached = this.readCache(key, isValid);
      if (cached !== null) return of(cached);

      return this.http.get<T>(url).pipe(
        tap((data) => {
          if (isValid(data)) this.writeCache(key, data);
        })
      );
    });
  }

  private readCache<T>(key: string, isValid: (data: unknown) => data is T): T | null {
    try {
      const value = localStorage.getItem(key);
      if (!value) return null;
      const entry: Partial<CacheEntry<unknown>> | null = JSON.parse(value);
      if (!entry || typeof entry.savedAt !== 'number' || !Number.isFinite(entry.savedAt)) return null;
      const age = Date.now() - entry.savedAt;
      if (age < 0 || age >= CACHE_DURATION || !isValid(entry.data)) return null;
      return entry.data;
    } catch {
      // El almacenamiento puede estar bloqueado o contener datos inválidos.
      return null;
    }
  }

  private writeCache<T>(key: string, data: T): void {
    try {
      const entry: CacheEntry<T> = { savedAt: Date.now(), data };
      localStorage.setItem(key, JSON.stringify(entry));
    } catch {
      // Una cuota llena o almacenamiento bloqueado no debe impedir la consulta.
    }
  }
}
