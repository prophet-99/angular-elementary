import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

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
export class AppComponent {}
