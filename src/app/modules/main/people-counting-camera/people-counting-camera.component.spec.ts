import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeopleCountingCameraComponent } from './people-counting-camera.component';

describe('SitWestZoneForumComponent', () => {
  let component: PeopleCountingCameraComponent;
  let fixture: ComponentFixture<PeopleCountingCameraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PeopleCountingCameraComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PeopleCountingCameraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
