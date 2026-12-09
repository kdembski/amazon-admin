import { TestBed } from '@angular/core/testing';
import { groupedChartStore } from '@app/features/scrapers/grouped-chart-store';
import { maxValues, setupStore, START } from './store-fixtures';

const WastedCountStore = groupedChartStore({ value: (point) => point.wasted }, 'value');

describe('groupedChartStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(START);
  });

  afterEach(() => vi.useRealTimers());

  const hidden = (store: InstanceType<typeof WastedCountStore>) => {
    return store.chart()?.series.map((line) => line.hidden);
  };

  it('starts with all countries shown and lists the countries and scrapers', () => {
    const { store } = setupStore(WastedCountStore);

    expect(maxValues(store.chart())).toEqual([
      ['Total', 20],
      ['Niemcy', 20],
      ['amazon-pdp-1', 50],
    ]);
    expect(hidden(store)).toEqual([true, false, true]);
    expect(store.lineOptions()).toEqual([
      { label: null, lines: [{ name: 'Total' }] },
      { label: 'Countries', lines: [{ name: 'Niemcy', flag: 'de' }] },
      { label: 'Scrapers', lines: [{ name: 'amazon-pdp-1' }] },
    ]);
    expect(store.selection()).toEqual(['Niemcy']);
  });

  it('keeps an empty selection after clearing', () => {
    const { store } = setupStore(WastedCountStore);

    store.setSelection([]);

    expect(store.selection()).toEqual([]);
  });

  it('shows countries and scrapers together without a reload', () => {
    const { api, store } = setupStore(WastedCountStore);
    const calls = api.getCountSeries.mock.calls.length;

    store.setSelection(['Niemcy', 'amazon-pdp-1']);

    expect(store.selection()).toEqual(['Niemcy', 'amazon-pdp-1']);
    expect(hidden(store)).toEqual([true, false, false]);
    expect(api.getCountSeries.mock.calls.length).toBe(calls);
  });

  it('keeps the selection when the range reloads', () => {
    const { api, store } = setupStore(WastedCountStore);
    const calls = api.getCountSeries.mock.calls.length;

    store.setSelection(['Niemcy']);
    store.setPreset('7d');
    TestBed.tick();

    expect(api.getCountSeries.mock.calls.length).toBeGreaterThan(calls);
    expect(store.selection()).toEqual(['Niemcy']);
    expect(hidden(store)).toEqual([true, false, true]);
  });
});
