import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotOneComponent } from './plot-one.component';

describe('PlotOneComponent', () => {
  let component: PlotOneComponent;
  let fixture: ComponentFixture<PlotOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotOneComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlotOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
