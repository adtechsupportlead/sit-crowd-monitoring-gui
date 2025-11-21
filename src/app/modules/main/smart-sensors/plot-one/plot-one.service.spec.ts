import { TestBed } from '@angular/core/testing';

import { PlotOneService } from './plot-one.service';

describe('PlotOneService', () => {
  let service: PlotOneService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlotOneService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
