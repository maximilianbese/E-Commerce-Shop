import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../shared/services/cart-service';
import { ShippingOption } from '../../../shared/models/shipping-option';
import { SHIPPING_OPTIONS } from '../shipping-options';
import { CheckoutSteps } from '../checkout-steps/checkout-steps';
import { OrderSummary } from '../order-summary/order-summary';

@Component({
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe, CheckoutSteps, OrderSummary],
  selector: 'app-checkout-page',
  templateUrl: './checkout-page.html',
})
export class CheckoutPage {
  private readonly formBuilder = inject(FormBuilder);
  protected readonly cartService = inject(CartService);
  protected readonly shippingOptions = SHIPPING_OPTIONS;

  protected readonly form = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    street: ['', Validators.required],
    zip: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
    city: ['', Validators.required],
    shipping: ['standard' as ShippingOption['id']],
  });

  private readonly shippingId = toSignal(this.form.controls.shipping.valueChanges, {
    initialValue: this.form.controls.shipping.value,
  });

  protected readonly shippingPrice = computed(
    () => this.shippingOptions.find((option) => option.id === this.shippingId())?.price ?? 0,
  );

  protected readonly ordered = signal(false);

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.cartService.clear();
    this.form.reset();
    this.ordered.set(true);
  }
}
