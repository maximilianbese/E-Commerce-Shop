import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../shared/models/product';
import { ProductVariant } from '../../../shared/models/product-variant';
import { CartService } from '../../../shared/services/cart-service';
import { ProductService } from '../../../shared/services/product-service';
import { Button } from '../../../shared/ui/button/button';
import { ProductDimensions } from '../product-dimensions/product-dimensions';
import { ThumbnailPipe } from '../../../shared/pipes/thumbnail-pipe';
import { ToastService } from '../../../shared/services/toast-service';

@Component({
  imports: [CurrencyPipe, RouterLink, Button, ProductDimensions, ThumbnailPipe],
  selector: 'app-product-detail-page',
  styleUrl: './product-detail-page.scss',
  templateUrl: './product-detail-page.html',
})
export class ProductDetailPage {
  private readonly cartService = inject(CartService);
  private readonly toastService = inject(ToastService);
  private readonly productService = inject(ProductService);
  readonly id = input.required<string>();

  protected readonly product = computed(() => {
    const products = this.productService.products.value() ?? [];
    return products.find((product) => product.id === this.id());
  });

  protected readonly selectedVariant = linkedSignal<ProductVariant | undefined>(
    () => this.product()?.variants?.[0],
  );

  protected readonly selectedImage = linkedSignal(
    () => this.selectedVariant()?.imageUrl ?? this.product()?.imageUrl,
  );

  protected readonly price = computed(
    () => this.selectedVariant()?.price ?? this.product()?.price ?? null,
  );

  protected readonly dimensions = computed(
    () => this.selectedVariant()?.dimensions ?? this.product()?.dimensions,
  );

  protected selectImage(product: Product, imageUrl: string): void {
    const variant = product.variants?.find((variant) => variant.imageUrl === imageUrl);
    if (variant) {
      this.selectedVariant.set(variant);
    }
    this.selectedImage.set(imageUrl);
  }

  protected addToCart(product: Product): void {
    this.cartService.add(product, this.selectedVariant());
    this.toastService.show(`${product.name} liegt im Warenkorb`);
  }
}
