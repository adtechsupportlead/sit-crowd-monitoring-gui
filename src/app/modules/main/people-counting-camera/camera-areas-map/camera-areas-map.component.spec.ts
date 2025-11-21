import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CameraAreasMapComponent } from './camera-areas-map.component';

describe('CameraAreasMapComponent', () => {
  let component: CameraAreasMapComponent;
  let fixture: ComponentFixture<CameraAreasMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CameraAreasMapComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CameraAreasMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
