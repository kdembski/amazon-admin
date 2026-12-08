import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { withChart } from '@app/shared/charts/chart-store';
import { ScraperCountPoint, ScraperCountSeriesByKey } from '@app/types/api-dtos';
import { ChartSeries } from '@app/types/chart';
import { Granularity, TimeRange } from '@app/types/time-range';
import { loadCountSeries } from './load-count-series';
import { showSelected, TOTAL } from './line-selection';
import { toCountSeries, toTotalCountSeries } from './scraper-count-series';

export const groupedChartStore = <M extends string>(
  values: Record<M, (point: ScraperCountPoint) => number>,
  mode: M,
) => {
  const toLines = (dto: ScraperCountSeriesByKey, range: TimeRange, unit: Granularity) => {
    const groups = [toTotalCountSeries(dto.country), ...dto.country, ...dto.scraper];
    const entries = (Object.keys(values) as M[]).map((key) => [
      key,
      toCountSeries(groups, range, unit, { '': values[key] }),
    ]);

    return {
      lines: Object.fromEntries(entries) as Record<M, ChartSeries[]>,
      countries: dto.country.map(({ group }) => group),
      scrapers: dto.scraper.map(({ group }) => group),
    };
  };

  return signalStore(
    withChart(loadCountSeries, toLines),
    withState({ mode, selection: [TOTAL] }),
    withComputed(({ data, mode, selection }) => ({
      lineOptions: computed(() => [
        { label: null, lines: [TOTAL] },
        { label: 'Countries', lines: data()?.series.countries ?? [] },
        { label: 'Scrapers', lines: data()?.series.scrapers ?? [] },
      ]),
      chart: computed(() => {
        const loaded = data();

        return (
          loaded && {
            unit: loaded.unit,
            series: showSelected(loaded.series.lines[mode()], selection()),
          }
        );
      }),
    })),
    withMethods((store) => ({
      setMode: (mode: M) => patchState(store, { mode }),
      setSelection: (selection: string[]) => patchState(store, { selection }),
    })),
  );
};
