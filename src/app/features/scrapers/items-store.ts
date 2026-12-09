import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { apiLoad } from '@app/core/api/api-load';
import { ScrapersApiService } from '@app/core/api/scrapers-api-service';
import { withChart } from '@app/shared/charts/chart-store';
import { showSelected, TOTAL, toTotalSeries } from './line-selection';
import { toScraperSeries } from './scraper-series';

export const ItemsStore = signalStore(
  withChart(
    apiLoad(ScrapersApiService, (api, range) => api.getSeries(range)),
    (dto, range, unit) => {
      const scrapers = toScraperSeries(dto, range, unit, 'itemsPerSecond');

      return [toTotalSeries(scrapers), ...scrapers];
    },
  ),
  withState({ selection: [TOTAL] }),
  withComputed(({ data, selection }) => ({
    lineOptions: computed(() => [
      {
        label: null,
        lines: (data()?.series.map((line) => line.label) ?? [TOTAL]).map((name) => ({ name })),
      },
    ]),
    chart: computed(() => {
      const loaded = data();

      return loaded && { unit: loaded.unit, series: showSelected(loaded.series, selection()) };
    }),
  })),
  withMethods((store) => ({
    setSelection: (selection: string[]) => patchState(store, { selection }),
  })),
);
