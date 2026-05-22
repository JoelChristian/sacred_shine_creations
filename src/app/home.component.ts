import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { products, Product } from './products';
import { CartService } from './cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  readonly products = products;

  constructor(public cart: CartService) {}

  addToCart(product: Product) {
    this.cart.addToCart(product);
  }

  isAdded(product: Product) {
    return this.cart.isInCart(product);
  }
}
