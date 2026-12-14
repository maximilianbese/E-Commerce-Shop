import { booleanAttribute, Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartItem } from '../../../shared/models/cart-item';
import { CartService } from '../../../shared/services/cart-service';
import { ThumbnailPipe } from '../../../shared/pipes/thumbnail-pipe';

@Component({
  imports: [CurrencyPipe, RouterLink, ThumbnailPipe],
  selector: 'app-cart-item-row',
  templateUrl: './cart-item-row.html',
})
export class CartItemRow {
  protected readonly cartService = inject(CartService);
  readonly item = input.required<CartItem>();
  readonly editable = input(false, { transform: booleanAttribute });

  protected readonly key = computed(() => this.cartService.keyOf(this.item()));
  protected readonly price = computed(() => this.cartService.priceOf(this.item()));
}
