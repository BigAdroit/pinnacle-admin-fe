import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseIndex } from './course-index';

describe('CourseIndex', () => {
  let component: CourseIndex;
  let fixture: ComponentFixture<CourseIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseIndex);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
