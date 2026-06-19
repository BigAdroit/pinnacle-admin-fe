import { TestBed } from '@angular/core/testing';

import { Lessonservice } from './lessonservice';

describe('Lessonservice', () => {
  let service: Lessonservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Lessonservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
