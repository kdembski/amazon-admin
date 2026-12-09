import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { withChart } from '@app/shared/charts/chart-store';
import { countryName } from '@app/shared/format/country-name';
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
    const countries = dto.country.map((series) => ({
      ...series,
      group: series.countryCode ? countryName(series.countryCode) : series.group,
    }));
    const groups = [toTotalCountSeries(countries), ...countries, ...dto.scraper];
    const entries = (Object.keys(values) as M[]).map((key) => [
      key,
      toCountSeries(groups, range, unit, { '': values[key] }),
    ]);

    return {
      lines: Object.fromEntries(entries) as Record<M, ChartSeries[]>,
      countries: countries.map(({ group, countryCode }) => ({ name: group, flag: countryCode })),
      scrapers: dto.scraper.map(({ group }) => ({ name: group })),
    };
  };

  return signalStore(
    withChart(loadCountSeries, toLines),
    withState({ mode, chosen: null as string[] | null }),
    withComputed(({ data, chosen }) => ({
      selection: computed(() => chosen() ?? data()?.series.countries.map(({ name }) => name) ?? []),
    })),
    withComputed(({ data, mode, selection }) => ({
      lineOptions: computed(() => [
        { label: null, lines: [{ name: TOTAL }] },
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
      setSelection: (selection: string[]) => patchState(store, { chosen: selection }),
    })),
  );
};
