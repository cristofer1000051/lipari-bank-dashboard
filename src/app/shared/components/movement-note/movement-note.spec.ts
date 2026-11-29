import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovementNote } from './movement-note';

describe('MovementNote', () => {
  let fixture: ComponentFixture<MovementNote>;

  beforeEach(async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({ imports: [MovementNote] }).compileComponents();
    fixture = TestBed.createComponent(MovementNote);
  });

  afterEach(() => vi.restoreAllMocks());

  it('mantiene la formattazione sicura', async () => {
    fixture.componentRef.setInput('note', '<b>Urgente</b>');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('b')?.textContent).toBe('Urgente');
  });

  it('rimuove onerror da un tentativo di XSS', async () => {
    fixture.componentRef.setInput('note', '<img src=x onerror="alert(\'xss\')">');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.innerHTML).not.toContain('onerror');
  });
});
