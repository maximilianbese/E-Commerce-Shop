import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductDimensions } from './product-dimensions';

describe('ProductDimensions', () => {
  let component: ProductDimensions;
  let fixture: ComponentFixture<ProductDimensions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDimensions],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDimensions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
