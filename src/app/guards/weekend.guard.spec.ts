import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { weekendGuard } from './weekend.guard';

describe('weekendGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => weekendGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
