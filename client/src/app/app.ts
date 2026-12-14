import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/layout/header/header';
import { Footer } from './shared/layout/footer/footer';
import { DemoBanner } from './shared/layout/demo-banner/demo-banner';
import { Toast } from './shared/ui/toast/toast';
import { CartDrawer } from './features/cart/cart-drawer/cart-drawer';

@Component({
  imports: [RouterOutlet, DemoBanner, Header, Footer, CartDrawer, Toast],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
