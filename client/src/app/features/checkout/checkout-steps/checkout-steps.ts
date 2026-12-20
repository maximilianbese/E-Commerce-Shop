import { Component, input } from '@angular/core';

@Component({
  selector: 'app-checkout-steps',
  templateUrl: './checkout-steps.html',
})
export class CheckoutSteps {
  readonly current = input.required<number>();
  protected readonly steps = ['Warenkorb', 'Kasse', 'Fertig'];
}
