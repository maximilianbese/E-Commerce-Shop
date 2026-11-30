import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DemoBanner } from './demo-banner';

describe('DemoBanner', () => {
  let component: DemoBanner;
  let fixture: ComponentFixture<DemoBanner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemoBanner],
    }).compileComponents();

    fixture = TestBed.createComponent(DemoBanner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
