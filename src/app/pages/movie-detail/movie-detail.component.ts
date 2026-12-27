import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { MovieDetail } from '@core/models/movie.model';
import { MovieDbThumbPipe } from '@shared/pipes/movie-db-thumb.pipe';

@Component({
  selector: 'app-movie-detail',
  imports: [DecimalPipe, RouterLink, MovieDbThumbPipe],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieDetailComponent {
  private readonly route = inject(ActivatedRoute);
  readonly movie = toSignal(this.route.data.pipe(map((data) => data['movie'] as MovieDetail | null)), { requireSync: true });
}
