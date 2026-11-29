import { ComponentFixture, TestBed } from '@angular/core/testing';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';

import { AccountSummaryCard } from './account-summary-card';

describe('AccountSummaryCard', () => {
  let component: AccountSummaryCard;
  let fixture: ComponentFixture<AccountSummaryCard>;

  beforeEach(async () => {
    registerLocaleData(localeIt);
    await TestBed.configureTestingModule({
      imports: [AccountSummaryCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountSummaryCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('accountId', 'ACC-001');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
