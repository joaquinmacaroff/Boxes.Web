import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkshopTable } from './workshop-table';

describe('WorkshopTable', () => {
  let component: WorkshopTable;
  let fixture: ComponentFixture<WorkshopTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkshopTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WorkshopTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
