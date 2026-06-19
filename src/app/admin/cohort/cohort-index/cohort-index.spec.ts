import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CohortIndex } from './cohort-index';

describe('CohortIndex', () => {
  let component: CohortIndex;
  let fixture: ComponentFixture<CohortIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CohortIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CohortIndex);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
