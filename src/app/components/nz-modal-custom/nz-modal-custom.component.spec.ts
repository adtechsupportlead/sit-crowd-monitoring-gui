import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NzModalCustomComponent } from './nz-modal-custom.component';

describe('NzModalCustomComponent', () => {
  let component: NzModalCustomComponent;
  let fixture: ComponentFixture<NzModalCustomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NzModalCustomComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NzModalCustomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
