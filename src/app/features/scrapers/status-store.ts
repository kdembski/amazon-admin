import { signalStore } from '@ngrx/signals';
import { apiLoad } from '@app/core/api/api-load';
import { ScrapersApiService } from '@app/core/api/scrapers-api-service';
import { withPolling } from '@app/shared/polling/with-polling';

export const StatusStore = signalStore(
  withPolling(apiLoad(ScrapersApiService, (api) => api.getStatuses())),
);
