import { TransferStore } from '@app/features/scrapers/transfer-store';
import { maxValues, setupStore, START } from './store-fixtures';

describe('TransferStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(START);
  });

  afterEach(() => vi.useRealTimers());

  it('starts with proxy and direct megabytes together', () => {
    const { store } = setupStore(TransferStore);

    expect(store.mode()).toBe('total');
    expect(maxValues(store.chart())).toEqual([
      ['Total', 4],
      ['Niemcy', 4],
      ['amazon-pdp-1', 4],
    ]);
  });

  it('switches between proxy and direct megabytes and keeps the selection', () => {
    const { store } = setupStore(TransferStore);

    store.setSelection(['Niemcy']);
    store.setMode('proxy');

    expect(maxValues(store.chart())).toEqual([
      ['Total', 3],
      ['Niemcy', 3],
      ['amazon-pdp-1', 3],
    ]);
    expect(store.selection()).toEqual(['Niemcy']);

    store.setMode('direct');

    expect(maxValues(store.chart())).toEqual([
      ['Total', 1],
      ['Niemcy', 1],
      ['amazon-pdp-1', 1],
    ]);
  });
});
