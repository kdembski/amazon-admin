const names = new Intl.DisplayNames(['pl'], { type: 'region' });

export const countryName = (code: string) => {
  try {
    return names.of(code.toUpperCase()) ?? code;
  } catch {
    return code;
  }
};
