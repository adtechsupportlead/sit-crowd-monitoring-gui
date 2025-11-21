import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlotTwoComponent } from './plot-two.component';

describe('PlotTwoComponent', () => {
  let component: PlotTwoComponent;
  let fixture: ComponentFixture<PlotTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlotTwoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlotTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
