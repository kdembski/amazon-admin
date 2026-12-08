import { WastedStore } from '@app/features/scrapers/wasted-store';
import { maxValues, setupStore, START } from './store-fixtures';

describe('WastedStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(START);
  });

  afterEach(() => vi.useRealTimers());

  it('derives wasted % for Total, every country and every scraper', () => {
    const { store } = setupStore(WastedStore);

    expect(maxValues(store.chart())).toEqual([
      ['Total', 10],
      ['Niemcy', 10],
      ['amazon-pdp-1', 25],
    ]);
  });
});
