import { TestBed } from '@angular/core/testing';

import { PlotTwoService } from './plot-two.service';

describe('PlotTwoService', () => {
  let service: PlotTwoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlotTwoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
