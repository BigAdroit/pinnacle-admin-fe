import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminIndex } from './admin-index';

describe('AdminIndex', () => {
  let component: AdminIndex;
  let fixture: ComponentFixture<AdminIndex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminIndex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminIndex);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
