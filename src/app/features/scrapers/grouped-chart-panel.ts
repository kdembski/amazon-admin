import { Component, input } from '@angular/core';
import { TimeSeriesChart } from '@app/shared/charts/time-series-chart';
import { RangePanel } from '@app/shared/range-panel/range-panel';
import { ChartPanelSource } from '@app/types/chart';
import { LineSelect } from './line-select';

@Component({
  selector: 'app-grouped-chart-panel',
  imports: [LineSelect, RangePanel, TimeSeriesChart],
  template: `
    <app-range-panel [heading]="heading()" [source]="source()" [chart]="true">
      <app-line-select panelActions [source]="source()" [label]="heading() + ' lines'" />
      @if (source().chart(); as chart) {
        <app-time-series-chart [series]="chart.series" [unit]="chart.unit" />
      }
    </app-range-panel>
  `,
})
export class GroupedChartPanel {
  readonly heading = input.required<string>();
  readonly source = input.required<ChartPanelSource>();
}
