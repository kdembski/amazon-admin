import { Signal } from '@angular/core';
import { RangePanelSource } from './range-panel';
import { LineSelectSource } from './scrapers';
import { Granularity } from './time-range';

export interface ChartPoint {
  t: Date;
  value: number;
}

export interface ChartSeries {
  label: string;
  hidden?: boolean;
  color?: string;
  points: ChartPoint[];
}

export interface ChartData<S = ChartSeries[]> {
  series: S;
  unit: Granularity;
}

export type ChartType = 'line' | 'bar';

export interface ChartOptionsInput {
  series: ChartSeries[];
  type: ChartType;
  stacked: boolean;
  unit: Granularity;
  pointLabels: boolean;
  text: string;
  grid: string;
}

export interface ChartPanelSource extends RangePanelSource, LineSelectSource {
  chart: Signal<ChartData | null>;
}
