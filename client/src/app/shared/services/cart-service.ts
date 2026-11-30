import { computed, Service, signal, effect } from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

const STORAGE_KEY = 'wohlfuehlatmosphaere.cart';

@Service()
export class CartService {
  readonly items = signal<CartItem[]>(this.load());

  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));

  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + (item.product.price ?? 0) * item.quantity, 0),
  );

  add(product: Product): void {
    this.items.update((list) => {
      const existing = list.find((item) => item.product.id === product.id);

      if (existing) {
        return list.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...list, { product, quantity: 1 }];
    });
  }

  remove(productId: string): void {
    this.items.update((list) => list.filter((item) => item.product.id !== productId));
  }

  decrease(productId: string): void {
    this.items.update((list) =>
      list
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
        )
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

  constructor() {
    effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items())));
  }
}
