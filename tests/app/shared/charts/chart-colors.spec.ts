import { COLORS, COUNTRY_COLORS, cssVar, seriesColor } from '@app/shared/charts/chart-colors';

describe('seriesColor', () => {
  it('cycles through the palette', () => {
    expect(seriesColor(0)).toBe(COLORS[0]);
    expect(seriesColor(COLORS.length + 1)).toBe(COLORS[1]);
  });
});

describe('COUNTRY_COLORS', () => {
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a: string, b: string) => {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);

    return (light + 0.05) / (dark + 0.05);
  };
  const colors = Object.values(COUNTRY_COLORS);

  it('gives every country its own color', () => {
    expect(new Set(colors).size).toBe(colors.length);
  });

  it('keeps every color at least 3:1 against the light and the dark background', () => {
    colors.forEach((color) => {
      expect(contrast(color, '#ffffff')).toBeGreaterThanOrEqual(3);
      expect(contrast(color, '#1b1b1f')).toBeGreaterThanOrEqual(3);
    });
  });
});

describe('cssVar', () => {
  afterEach(() => vi.restoreAllMocks());

  it('reads the computed color of a probe styled with the variable and removes the probe', () => {
    const computed = vi.spyOn(window, 'getComputedStyle').mockImplementation((element) => {
      expect((element as HTMLElement).style.color).toBe('var(--test-color, #000)');

      return { color: 'rgb(1, 2, 3)' } as CSSStyleDeclaration;
    });

    expect(cssVar('--test-color', '#000')).toBe('rgb(1, 2, 3)');
    expect(computed).toHaveBeenCalledTimes(1);
    expect(document.body.querySelector('span')).toBeNull();
  });
});
