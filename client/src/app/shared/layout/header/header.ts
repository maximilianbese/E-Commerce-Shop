import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { ToastService } from '../../services/toast-service';
import { CartDrawerService } from '../../services/cart-drawer-service';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  protected readonly cartService = inject(CartService);
  protected readonly toastService = inject(ToastService);
  protected readonly cartDrawer = inject(CartDrawerService);
}
