import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductCart } from './features/product-cart/components/product-cart/product-cart';

@Component({
  imports: [RouterOutlet, ProductCart],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('signals');
}
