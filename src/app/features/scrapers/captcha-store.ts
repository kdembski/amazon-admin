import { groupedChartStore } from './grouped-chart-store';
import { requestPercent } from './scraper-count-metrics';

export const CaptchaStore = groupedChartStore(
  { value: requestPercent((point) => point.captcha) },
  'value',
);
