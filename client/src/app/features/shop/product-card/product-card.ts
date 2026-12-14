import { Component, inject, input } from '@angular/core';
import { Button } from '../../../shared/ui/button/button';
import { Product } from '../../../shared/models/product';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../../shared/services/cart-service';
import { RouterLink } from '@angular/router';
import { ThumbnailPipe } from '../../../shared/pipes/thumbnail-pipe';
import { ToastService } from '../../../shared/services/toast-service';

@Component({
  imports: [Button, CurrencyPipe, RouterLink, ThumbnailPipe],
  selector: 'app-product-card',
  styleUrl: './product-card.scss',
  templateUrl: './product-card.html',
})
export class ProductCard {
  private readonly cartService = inject(CartService);
  private readonly toastService = inject(ToastService);
  readonly product = input.required<Product>();
  protected addToCart(): void {
    this.cartService.add(this.product());
    this.toastService.show(`${this.product().name} liegt im Warenkorb`);
  }
}
