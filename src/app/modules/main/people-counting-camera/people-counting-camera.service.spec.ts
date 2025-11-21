import { TestBed } from '@angular/core/testing';

import { PeopleCountingCameraService } from './people-counting-camera.service';

describe('PeopleCountingCameraService', () => {
  let service: PeopleCountingCameraService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PeopleCountingCameraService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
