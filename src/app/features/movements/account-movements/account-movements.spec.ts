import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountMovements } from './account-movements';

describe('AccountMovements', () => {
  let component: AccountMovements;
  let fixture: ComponentFixture<AccountMovements>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountMovements],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountMovements);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
