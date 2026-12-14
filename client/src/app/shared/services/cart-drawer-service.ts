import { inject, Service, signal } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

@Service()
export class CartDrawerService {
  readonly isOpen = signal(false);

  constructor() {
    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.close();
      }
    });
  }

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }
}
