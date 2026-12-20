import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../shared/services/cart-service';
import { CartDrawerService } from '../../../shared/services/cart-drawer-service';
import { Button } from '../../../shared/ui/button/button';
import { CartItemRow } from '../../cart/cart-item-row/cart-item-row';

@Component({
  imports: [CurrencyPipe, Button, CartItemRow],
  selector: 'app-order-summary',
  templateUrl: './order-summary.html',
})
export class OrderSummary {
  protected readonly cartService = inject(CartService);
  protected readonly cartDrawer = inject(CartDrawerService);
  readonly shippingPrice = input.required<number>();

  protected readonly total = computed(() => this.cartService.total() + this.shippingPrice());
}
