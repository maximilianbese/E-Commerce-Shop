import { computed, effect, Service, signal } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';
import { ProductVariant } from '../models/product-variant';

const STORAGE_KEY = 'wohlfuehlatmosphaere.cart';

@Service()
export class CartService {
  readonly items = signal<CartItem[]>(this.load());

  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));

  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + this.priceOf(item) * item.quantity, 0),
  );

  constructor() {
    effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items())));
  }

  keyOf(item: Pick<CartItem, 'product' | 'variant'>): string {
    return item.variant ? `${item.product.id}:${item.variant.id}` : item.product.id;
  }

  priceOf(item: CartItem): number {
    return item.variant?.price ?? item.product.price ?? 0;
  }

  add(product: Product, variant?: ProductVariant): void {
    const key = this.keyOf({ product, variant });

    this.items.update((list) => {
      const existing = list.find((item) => this.keyOf(item) === key);

      if (existing) {
        return list.map((item) =>
          this.keyOf(item) === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...list, { product, variant, quantity: 1 }];
    });
  }

  remove(key: string): void {
    this.items.update((list) => list.filter((item) => this.keyOf(item) !== key));
  }

  decrease(key: string): void {
    this.items.update((list) =>
      list
        .map((item) => (this.keyOf(item) === key ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0),
    );
  }

  clear(): void {
    this.items.set([]);
  }

  private load(): CartItem[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    } catch {
      return [];
    }
  }
}
