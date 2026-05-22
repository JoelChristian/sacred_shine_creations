import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './cart.service';
import { CartSidebarComponent } from './cart-sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, CartSidebarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  cartOpen = signal(false);

  constructor(public cart: CartService) {}

  toggleCart() {
    this.cartOpen.update((value) => !value);
  }

  closeCart() {
    this.cartOpen.set(false);
  }
}
