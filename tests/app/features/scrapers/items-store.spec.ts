import { ItemsStore } from '@app/features/scrapers/items-store';
import { maxValues, setupStore, START } from './store-fixtures';

describe('ItemsStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(START);
  });

  afterEach(() => vi.useRealTimers());

  const hidden = (store: InstanceType<typeof ItemsStore>) => {
    return store.chart()?.series.map((line) => line.hidden);
  };

  it('starts with only the hourly Total of every scraper', () => {
    const { store } = setupStore(ItemsStore);

    expect(store.chart()?.unit).toBe('hour');
    expect(maxValues(store.chart())).toEqual([
      ['Total', 2],
      ['amazon-pdp-1', 2],
    ]);
    expect(store.chart()?.series[0].points).toHaveLength(24);
    expect(hidden(store)).toEqual([false, true]);
    expect(store.lineOptions()).toEqual([
      { label: null, lines: [{ name: 'Total' }, { name: 'amazon-pdp-1' }] },
    ]);
  });

  it('shows the selected scrapers', () => {
    const { store } = setupStore(ItemsStore);

    store.setSelection(['amazon-pdp-1']);

    expect(store.selection()).toEqual(['amazon-pdp-1']);
    expect(hidden(store)).toEqual([true, false]);
  });
});
