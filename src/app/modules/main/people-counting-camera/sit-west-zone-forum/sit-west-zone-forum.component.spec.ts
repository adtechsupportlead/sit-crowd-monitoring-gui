import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SitWestZoneForumComponent } from './sit-west-zone-forum.component';

describe('SitWestZoneForumComponent', () => {
  let component: SitWestZoneForumComponent;
  let fixture: ComponentFixture<SitWestZoneForumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SitWestZoneForumComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SitWestZoneForumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
