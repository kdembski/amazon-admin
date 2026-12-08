export const COLORS = [
  '#10b981',
  '#3b82f6',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#06b6d4',
  '#ec4899',
  '#84cc16',
];

export const seriesColor = (index: number) => COLORS[index % COLORS.length];

// Keep every colour unique and at least 3:1 against white and #1b1b1f.
export const COUNTRY_COLORS: Record<string, string> = {
  PL: '#dc2626',
  DE: '#a16207',
  FR: '#2563eb',
  IT: '#65a30d',
  ES: '#d97706',
  NL: '#ea580c',
  SE: '#0284c7',
  BE: '#78716c',
  GB: '#8b5cf6',
  IE: '#0d9488',
  TR: '#db2777',
};

export const cssVar = (name: string, fallback: string) => {
  const probe = document.createElement('span');

  probe.style.color = `var(${name}, ${fallback})`;
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();

  return color;
};
