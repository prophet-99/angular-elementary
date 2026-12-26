import { Component, inject, input, output, ChangeDetectionStrategy } from '@angular/core';
import { AsyncPipe } from '@angular/common';

import { ModalEventBusService } from './modal.event-bus.service';
import { ButtonComponent } from '../button/button.component';

const NG_IMPORTS = [AsyncPipe];
const IMPORTS = [ButtonComponent];

@Component({
  selector: 'app-modal',
  imports: [...NG_IMPORTS, ...IMPORTS],
  templateUrl: './modal.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modal.component.scss',
})
export class ModalComponent {
  // DI
  readonly modalEventBusService = inject(ModalEventBusService);
  // LOCALE
  onAccept = output<void>();
  preventAction = input(false);
}
