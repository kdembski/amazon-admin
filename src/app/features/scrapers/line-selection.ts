import { sumBy } from '@app/shared/math/sum';
import { ChartSeries } from '@app/types/chart';

export const TOTAL = 'Total';

export const showSelected = (series: ChartSeries[], selection: string[]): ChartSeries[] => {
  return series.map((line) => ({ ...line, hidden: !selection.includes(line.label) }));
};

export const toTotalSeries = (series: ChartSeries[]): ChartSeries => ({
  label: TOTAL,
  points: (series[0]?.points ?? []).map(({ t }, index) => ({
    t,
    value: sumBy(series, (line) => line.points[index].value),
  })),
});
