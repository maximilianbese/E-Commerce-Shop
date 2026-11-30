import { Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Dimensions } from '../../../shared/models/dimensions';

const DIMENSION_LABELS: { key: keyof Dimensions; label: string }[] = [
  { key: 'width', label: 'Breite' },
  { key: 'height', label: 'Höhe' },
  { key: 'length', label: 'Länge' },
  { key: 'diameter', label: 'Durchmesser' },
];

@Component({
  imports: [DecimalPipe],
  selector: 'app-product-dimensions',
  styleUrl: './product-dimensions.scss',
  templateUrl: './product-dimensions.html',
})
export class ProductDimensions {
  readonly dimensions = input<Dimensions>();

  protected readonly rows = computed(() => {
    const dimensions = this.dimensions();
    if (!dimensions) {
      return [];
    }
    return DIMENSION_LABELS.filter(({ key }) => dimensions[key] !== undefined).map(
      ({ key, label }) => ({ label, value: dimensions[key] }),
    );
  });
}
