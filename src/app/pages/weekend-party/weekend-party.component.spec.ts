import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeekendPartyComponent } from './weekend-party.component';

describe('WeekendPartyComponent', () => {
  let component: WeekendPartyComponent;
  let fixture: ComponentFixture<WeekendPartyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeekendPartyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeekendPartyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
