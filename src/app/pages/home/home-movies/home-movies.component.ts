import {
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChild,
  ChangeDetectionStrategy
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { map } from 'rxjs';

import { TheMovieDbService } from '@core/services/the-movie-db.service';
import { HomeCardComponent } from '@pages/home/home-card/home-card.component';

const IMPORTS = [HomeCardComponent, RouterLink];

@Component({
  selector: 'app-home-movies',
  imports: [...IMPORTS],
  templateUrl: './home-movies.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home-movies.component.scss',
})
export class HomeMoviesComponent {
  // DI
  private readonly theMovieDBService = inject(TheMovieDbService);
  // LOCAL
  searchInputRef =
    viewChild.required<ElementRef<HTMLInputElement>>('searchInput');
  searchTerm = signal('');
  popularMovies = toSignal(
    this.theMovieDBService
      .getPopularMovies()
      .pipe(map(({ results }) => results))
  );
  filteredMovies = computed(() => {
    const searchValue = this.searchTerm();

    return this.popularMovies()?.filter((movie) =>
      movie.title.toLowerCase().includes(searchValue.toLowerCase())
    );
  });

  onSearchChange() {
    const value = this.searchInputRef().nativeElement.value;
    this.searchTerm.set(value);
  }
}
