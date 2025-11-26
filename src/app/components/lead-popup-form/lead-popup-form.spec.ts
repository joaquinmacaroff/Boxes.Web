import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeadPopupForm } from './lead-popup-form';

describe('LeadPopupForm', () => {
  let component: LeadPopupForm;
  let fixture: ComponentFixture<LeadPopupForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeadPopupForm],
    }).compileComponents();

    fixture = TestBed.createComponent(LeadPopupForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
