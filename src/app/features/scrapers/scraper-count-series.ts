import { toBuckets } from '@app/shared/charts/buckets';
import { COUNTRY_COLORS } from '@app/shared/charts/chart-colors';
import { chartPoints } from '@app/shared/charts/to-chart-points';
import { sumFields } from '@app/shared/math/sum';
import { ScraperCountPoint, ScraperCountSeries } from '@app/types/api-dtos';
import { ChartSeries } from '@app/types/chart';
import { Granularity, TimeRange } from '@app/types/time-range';
import { TOTAL } from './line-selection';

const COUNT_FIELDS = [
  'requests',
  'wasted',
  'captcha',
  'http503',
  'items',
  'itemAttempts',
  'proxyBytes',
  'directBytes',
] as const;

const emptyCountPoint = (t: string): ScraperCountPoint => ({ t, ...sumFields([], COUNT_FIELDS) });

const sumCountPoints = (dayStart: Date, points: ScraperCountPoint[]): ScraperCountPoint => ({
  t: dayStart.toISOString(),
  ...sumFields(points, COUNT_FIELDS),
});

export const toTotalCountSeries = (series: ScraperCountSeries[]): ScraperCountSeries => {
  const byHour = new Map<string, ScraperCountPoint[]>();

  series.forEach(({ points }) => {
    points.forEach((point) => byHour.set(point.t, [...(byHour.get(point.t) ?? []), point]));
  });

  return {
    group: TOTAL,
    points: [...byHour].map(([t, points]) => ({ t, ...sumFields(points, COUNT_FIELDS) })),
  };
};

const lineLabel = (group: string, name: string) => (name ? `${group} ${name}` : group);

export const toCountSeries = (
  series: ScraperCountSeries[],
  range: TimeRange,
  unit: Granularity,
  lines: Record<string, (point: ScraperCountPoint) => number>,
): ChartSeries[] => {
  return series.flatMap(({ group, countryCode, points }) => {
    const buckets = toBuckets(points, range, unit, emptyCountPoint, sumCountPoints);

    return Object.entries(lines).map(([name, value]) => ({
      label: lineLabel(group, name),
      color: COUNTRY_COLORS[countryCode?.toUpperCase() ?? ''],
      points: chartPoints(buckets, value),
    }));
  });
};
