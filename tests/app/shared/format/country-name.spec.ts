import { countryName } from '@app/shared/format/country-name';

describe('countryName', () => {
  it('names the country of an ISO code in Polish', () => {
    expect(['de', 'gb', 'be', 'se'].map(countryName)).toEqual([
      'Niemcy',
      'Wielka Brytania',
      'Belgia',
      'Szwecja',
    ]);
  });

  it('keeps a code it cannot name', () => {
    expect(countryName('xyz1')).toBe('xyz1');
  });
});
