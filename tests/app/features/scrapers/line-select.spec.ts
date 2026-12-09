import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LineSelect } from '@app/features/scrapers/line-select';
import { LineSelectSource } from '@app/types/scrapers';

const render = async (initial = ['Total']) => {
  const selection = signal(initial);
  const source = {
    lineOptions: signal([
      { label: null, lines: [{ name: 'Total' }] },
      { label: 'Countries', lines: [{ name: 'Niemcy', flag: 'de' }] },
      { label: 'Scrapers', lines: [{ name: 'amazon-pdp-1' }] },
    ]),
    selection,
    setSelection: vi.fn((values: string[]) => selection.set(values)),
  } satisfies LineSelectSource;
  const fixture = TestBed.createComponent(LineSelect);
  fixture.componentRef.setInput('source', source);
  fixture.componentRef.setInput('label', 'Wasted % lines');
  await fixture.whenStable();

  return { fixture, source, element: fixture.nativeElement as HTMLElement };
};

const clearButton = (element: HTMLElement) =>
  element.querySelector<HTMLButtonElement>('button.clear');

describe('LineSelect', () => {
  it('labels the dropdown and shows the selection', async () => {
    const { element } = await render();

    const select = element.querySelector('mat-select')!;
    expect(select.getAttribute('aria-label')).toBe('Wasted % lines');
    expect(select.textContent).toContain('Total');
  });

  it('lists Total and the lines in labelled sections', async () => {
    const { fixture, source, element } = await render();

    element.querySelector<HTMLElement>('.mat-mdc-select-trigger')!.click();
    await fixture.whenStable();
    const options = [...document.querySelectorAll<HTMLElement>('mat-option')];
    const groups = [...document.querySelectorAll('mat-optgroup')];

    expect(options.map((option) => option.textContent?.trim())).toEqual([
      'Total',
      'Niemcy',
      'amazon-pdp-1',
    ]);
    expect(options[1].querySelector('.fi.fi-de')?.getAttribute('aria-hidden')).toBe('true');
    expect(options[0].querySelector('.fi')).toBeNull();
    expect(
      groups.map((group) => group.querySelector('.mat-mdc-optgroup-label')?.textContent?.trim()),
    ).toEqual(['Countries', 'Scrapers']);

    options[2].click();
    await fixture.whenStable();

    expect(source.setSelection).toHaveBeenCalledWith(['Total', 'amazon-pdp-1']);
  });

  it('clears the selection from inside the dropdown and keeps the focus on it', async () => {
    const { fixture, source, element } = await render(['Total', 'Niemcy']);

    expect(clearButton(element)?.getAttribute('aria-label')).toBe('Clear Wasted % lines');

    clearButton(element)!.click();
    await fixture.whenStable();

    expect(source.setSelection).toHaveBeenCalledWith([]);
    expect(clearButton(element)).toBeNull();
    expect(document.activeElement).toBe(element.querySelector('mat-select'));
  });

  it('closes the dropdown at once', async () => {
    const { fixture, element } = await render();

    element.querySelector<HTMLElement>('.mat-mdc-select-trigger')!.click();
    await fixture.whenStable();
    document.querySelector<HTMLElement>('.cdk-overlay-backdrop')!.click();
    await fixture.whenStable();

    expect(document.querySelector('.line-select-panel')).toBeNull();
  });
});
