import { CaptchaStore } from '@app/features/scrapers/captcha-store';
import { maxValues, setupStore, START } from './store-fixtures';

describe('CaptchaStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(START);
  });

  afterEach(() => vi.useRealTimers());

  it('derives captcha % per country', () => {
    const { store } = setupStore(CaptchaStore);

    expect(maxValues(store.chart())).toEqual([
      ['Total', 2],
      ['Niemcy', 2],
      ['amazon-pdp-1', 2],
    ]);
  });
});
