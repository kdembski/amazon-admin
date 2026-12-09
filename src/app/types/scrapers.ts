import { Signal } from '@angular/core';
import { ScraperMetricSummary, ScraperSeriesPoint } from './api-dtos';

export type ScraperChartField = keyof Omit<ScraperSeriesPoint, 't' | 'requests'>;

export type ScraperSummaryField = (summary: ScraperMetricSummary) => number;

export type TransferMode = 'proxy' | 'direct' | 'total';

export interface LineOption {
  name: string;
  flag?: string;
}

export interface LineOptionGroup {
  label: string | null;
  lines: LineOption[];
}

export interface LineSelectSource {
  lineOptions: Signal<LineOptionGroup[]>;
  selection: Signal<string[]>;
  setSelection: (values: string[]) => void;
}

export interface TransferModeSource {
  mode: Signal<TransferMode>;
  setMode: (mode: TransferMode) => void;
}
