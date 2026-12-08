import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TransferModeToggle } from '@app/features/scrapers/transfer-mode-toggle';
import { TransferMode, TransferModeSource } from '@app/types/scrapers';

const render = async () => {
  const mode = signal<TransferMode>('total');
  const source = {
    mode,
    setMode: vi.fn((value: TransferMode) => mode.set(value)),
  } satisfies TransferModeSource;
  const fixture = TestBed.createComponent(TransferModeToggle);
  fixture.componentRef.setInput('source', source);
  fixture.componentRef.setInput('label', 'Transfer bytes');
  await fixture.whenStable();

  return { fixture, source, element: fixture.nativeElement as HTMLElement };
};

describe('TransferModeToggle', () => {
  it('shows the modes with the current one checked', async () => {
    const { element } = await render();

    const toggles = [...element.querySelectorAll('mat-button-toggle')];
    expect(toggles.map((toggle) => toggle.textContent?.trim())).toEqual([
      'Proxy',
      'Direct',
      'Total',
    ]);
    expect(toggles[2].classList).toContain('mat-button-toggle-checked');
    expect(element.querySelector('mat-button-toggle-group')?.getAttribute('aria-label')).toBe(
      'Transfer bytes',
    );
  });

  it('passes a chosen mode to the source', async () => {
    const { fixture, source, element } = await render();

    element.querySelectorAll<HTMLButtonElement>('mat-button-toggle button')[0].click();
    await fixture.whenStable();

    expect(source.setMode).toHaveBeenCalledWith('proxy');
  });
});
