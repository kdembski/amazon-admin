import { TransferMode } from '@app/types/scrapers';
import { groupedChartStore } from './grouped-chart-store';
import { directMegabytes, proxyMegabytes, totalMegabytes } from './scraper-count-metrics';

export const TransferStore = groupedChartStore(
  { proxy: proxyMegabytes, direct: directMegabytes, total: totalMegabytes },
  'total' as TransferMode,
);
