import { Component, input, viewChild, ViewEncapsulation } from '@angular/core';
import { MATERIAL_ANIMATIONS } from '@angular/material/core';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { LineSelectSource } from '@app/types/scrapers';

@Component({
  selector: 'app-line-select',
  imports: [MatSelectModule],
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: MATERIAL_ANIMATIONS, useValue: { animationsDisabled: true } }],
  host: { '[class.selected]': 'source().selection().length > 0' },
  template: `
    <mat-select
      multiple
      placeholder="No lines"
      panelClass="line-select-panel"
      [panelWidth]="null"
      [aria-label]="label()"
      [value]="source().selection()"
      (selectionChange)="source().setSelection($event.value)"
    >
      @for (group of source().lineOptions(); track group.label) {
        @if (group.label; as label) {
          <mat-optgroup [label]="label">
            @for (line of group.lines; track line.name) {
              <mat-option [value]="line.name">
                @if (line.flag) {
                  <span class="fi fi-{{ line.flag }}" aria-hidden="true"></span>
                }
                {{ line.name }}
              </mat-option>
            }
          </mat-optgroup>
        } @else {
          @for (line of group.lines; track line.name) {
            <mat-option [value]="line.name">{{ line.name }}</mat-option>
          }
        }
      }
    </mat-select>
    @if (source().selection().length) {
      <button type="button" class="clear" [attr.aria-label]="'Clear ' + label()" (click)="clear()">
        ×
      </button>
    }
  `,
  styles: `
    app-line-select {
      position: relative;
    }

    app-line-select .clear {
      position: absolute;
      top: 5px;
      right: 4px;
      width: 20px;
      height: 20px;
      padding: 0;
      border: none;
      border-radius: var(--mat-sys-corner-extra-small);
      background: none;
      color: var(--mat-sys-on-surface-variant);
      font-size: 16px;
      line-height: 20px;
      cursor: pointer;
    }

    app-line-select .clear:hover {
      background: color-mix(in srgb, var(--mat-sys-on-surface) 8%, transparent);
    }

    app-line-select .clear:focus-visible {
      outline: 2px solid var(--mat-sys-primary);
    }

    app-line-select.selected .mat-mdc-select-arrow-wrapper {
      visibility: hidden;
    }

    app-line-select .mat-mdc-select {
      font-size: 12px;
    }

    app-line-select .mat-mdc-select-trigger {
      box-sizing: content-box;
      width: 162px;
      height: 28px;
      padding: 0 8px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: var(--mat-sys-corner-small);
    }

    app-line-select .mat-mdc-select:focus-visible .mat-mdc-select-trigger {
      outline: 2px solid var(--mat-sys-primary);
      outline-offset: 2px;
    }

    div.mat-mdc-select-panel.line-select-panel {
      min-width: 180px;
      margin-top: 4px;
      border-radius: var(--mat-sys-corner-small);
    }

    .line-select-panel::-webkit-scrollbar {
      width: 10px;
    }

    .line-select-panel::-webkit-scrollbar-track {
      margin: 4px 0;
    }

    .line-select-panel::-webkit-scrollbar-thumb {
      border: 3px solid transparent;
      border-radius: 5px;
      background: var(--mat-sys-outline) padding-box;
    }

    @supports not selector(::-webkit-scrollbar) {
      .line-select-panel {
        scrollbar-width: thin;
        scrollbar-color: var(--mat-sys-outline) transparent;
      }
    }

    .mat-mdc-select-panel-above div.mat-mdc-select-panel.line-select-panel {
      margin: 0 0 4px;
      border-radius: var(--mat-sys-corner-small);
    }

    .line-select-panel .mdc-list-item__primary-text {
      white-space: nowrap;
    }

    .line-select-panel .fi {
      margin-right: 8px;
    }

    @supports (anchor-name: --line-select) {
      app-line-select {
        anchor-scope: --line-select;
      }

      app-line-select .mat-mdc-select-trigger {
        anchor-name: --line-select;
      }

      app-line-select .cdk-overlay-connected-position-bounding-box {
        position-anchor: --line-select;
        position-area: block-end span-inline-end;
        position-try-fallbacks: flip-block;
        inset: auto !important;
        width: auto !important;
        height: auto !important;
        margin: 4px 0 0;
      }

      app-line-select div.mat-mdc-select-panel.line-select-panel {
        margin: 0;
      }
    }
  `,
})
export class LineSelect {
  readonly source = input.required<LineSelectSource>();
  readonly label = input.required<string>();
  private readonly select = viewChild.required(MatSelect);

  protected clear() {
    this.source().setSelection([]);
    this.select().focus();
  }
}
