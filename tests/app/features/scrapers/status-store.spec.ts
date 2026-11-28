import { StatusStore } from '@app/features/scrapers/status-store';
import { setupStore, status } from './store-fixtures';

describe('StatusStore', () => {
  it('loads the statuses', () => {
    const { store } = setupStore(StatusStore);

    expect(store.data()).toEqual([status]);
  });
});
