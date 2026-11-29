import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { BranchSearch } from './branch-search';
import { BranchService } from '../../../core/services/branch';

describe('BranchSearch', () => {
  let component: BranchSearch;
  let fixture: ComponentFixture<BranchSearch>;
  const search = vi.fn();

  beforeEach(async () => {
    vi.useFakeTimers();
    search.mockReset();
    search.mockReturnValue(of([{ id: 'BR-001', name: 'Filiale Milano Centro', city: 'Milano', address: 'Via Roma 1' }]));

    await TestBed.configureTestingModule({
      imports: [BranchSearch],
      providers: [{ provide: BranchService, useValue: { search } }],
    }).compileComponents();

    fixture = TestBed.createComponent(BranchSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => vi.useRealTimers());

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('con debounceTime fa una sola ricerca per "Mil" digitato velocemente', () => {
    const input = (fixture.nativeElement as HTMLElement).querySelector('input')!;
    for (const text of ['M', 'Mi', 'Mil']) {
      input.value = text;
      input.dispatchEvent(new Event('input'));
      vi.advanceTimersByTime(100);
    }
    expect(search).not.toHaveBeenCalled();

    vi.advanceTimersByTime(300);

    expect(search).toHaveBeenCalledTimes(1);
    expect(search).toHaveBeenCalledWith('Mil');
  });

  it('non cerca con un solo carattere', () => {
    const input = (fixture.nativeElement as HTMLElement).querySelector('input')!;
    input.value = 'M';
    input.dispatchEvent(new Event('input'));
    vi.advanceTimersByTime(400);
    expect(search).not.toHaveBeenCalled();
  });
});
