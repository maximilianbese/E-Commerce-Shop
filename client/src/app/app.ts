import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/layout/header/header';
import { Footer } from './shared/layout/footer/footer';
import { DemoBanner } from './shared/layout/demo-banner/demo-banner';
import { Toast } from './shared/ui/toast/toast';

@Component({
  imports: [RouterOutlet, DemoBanner, Header, Footer, Toast],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
