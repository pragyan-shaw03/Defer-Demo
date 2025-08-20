import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LargeChartComponent } from './large-chart.component';

describe('LargeChartComponent', () => {
  let component: LargeChartComponent;
  let fixture: ComponentFixture<LargeChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LargeChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LargeChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
