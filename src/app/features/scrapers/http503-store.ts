import { groupedChartStore } from './grouped-chart-store';
import { requestPercent } from './scraper-count-metrics';

export const Http503Store = groupedChartStore(
  { value: requestPercent((point) => point.http503) },
  'value',
);
