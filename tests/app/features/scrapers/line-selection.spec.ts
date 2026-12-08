import { showSelected, toTotalSeries } from '@app/features/scrapers/line-selection';
import { ChartSeries } from '@app/types/chart';

const t1 = new Date('2026-10-26T10:00:00.000Z');
const t2 = new Date('2026-10-26T11:00:00.000Z');
const line = (label: string, values: number[]): ChartSeries => ({
  label,
  points: values.map((value, index) => ({ t: [t1, t2][index], value })),
});

describe('showSelected', () => {
  it('hides every line that is not selected and ignores unknown names', () => {
    const series = [line('Total', [1]), line('de', [1]), line('fr', [1])];

    expect(showSelected(series, ['Total', 'xx']).map((s) => s.hidden)).toEqual([false, true, true]);
  });
});

describe('toTotalSeries', () => {
  it('sums the lines point by point', () => {
    expect(toTotalSeries([line('a', [1, 2]), line('b', [3, 4])])).toEqual(line('Total', [4, 6]));
  });

  it('gives an empty Total without lines', () => {
    expect(toTotalSeries([])).toEqual({ label: 'Total', points: [] });
  });
});
