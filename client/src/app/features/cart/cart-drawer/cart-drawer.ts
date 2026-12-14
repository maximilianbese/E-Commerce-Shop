import { Component, effect, ElementRef, inject, viewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../shared/services/cart-service';
import { CartDrawerService } from '../../../shared/services/cart-drawer-service';
import { CartItemRow } from '../cart-item-row/cart-item-row';

@Component({
  imports: [CurrencyPipe, RouterLink, CartItemRow],
  selector: 'app-cart-drawer',
  templateUrl: './cart-drawer.html',
})
export class CartDrawer {
  protected readonly cartService = inject(CartService);
  protected readonly cartDrawer = inject(CartDrawerService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const dialog = this.dialog().nativeElement;
      if (this.cartDrawer.isOpen() && !dialog.open) {
        dialog.showModal();
      }
      if (!this.cartDrawer.isOpen() && dialog.open) {
        dialog.close();
      }
    });
  }

  protected onClick(event: MouseEvent): void {
    const clickedBackdrop = event.target === event.currentTarget;
    const clickedLink = (event.target as Element).closest('a') !== null;
    if (clickedBackdrop || clickedLink) {
      this.cartDrawer.close();
    }
  }
}
