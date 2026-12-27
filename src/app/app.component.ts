import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { NavbarComponent } from '@core/components';

const NG_COMPONENTS = [RouterOutlet];
const COMPONENTS = [NavbarComponent];
@Component({
  selector: 'app-root',
  imports: [...NG_COMPONENTS, ...COMPONENTS],
  standalone: true,
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly router = inject(Router);
}
