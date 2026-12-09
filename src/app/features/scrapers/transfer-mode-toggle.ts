import { Component, input } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { TransferModeSource } from '@app/types/scrapers';

@Component({
  selector: 'app-transfer-mode-toggle',
  imports: [MatButtonToggleModule],
  template: `
    <mat-button-toggle-group
      hideSingleSelectionIndicator
      [value]="source().mode()"
      (change)="source().setMode($event.value)"
      [attr.aria-label]="label()"
    >
      <mat-button-toggle value="proxy">Proxy</mat-button-toggle>
      <mat-button-toggle value="direct">Direct</mat-button-toggle>
      <mat-button-toggle value="total">Total</mat-button-toggle>
    </mat-button-toggle-group>
  `,
})
export class TransferModeToggle {
  readonly source = input.required<TransferModeSource>();
  readonly label = input.required<string>();
}
