import { Injectable, computed, signal } from '@angular/core';
import { Product } from './products';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly cartItems = signal<CartItem[]>([]);
  readonly items = computed(() => this.cartItems());
  readonly count = computed(() => this.cartItems().reduce((sum, item) => sum + item.quantity, 0));
  readonly totalPrice = computed(() =>
    this.cartItems().reduce((sum, item) => {
      const price = parseInt(item.product.sellingPrice.replace(/[₹,]/g, ''));
      return sum + price * item.quantity;
    }, 0)
  );

  addToCart(product: Product) {
    if (product.soldOut) {
      return;
    }

    this.cartItems.update((items) => {
      const existing = items.find((item) => item.product.name === product.name);
      if (existing) {
        return items.map((item) =>
          item.product.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  removeFromCart(product: Product) {
    this.cartItems.update((items) =>
      items.filter((item) => item.product.name !== product.name)
    );
  }

  updateQuantity(product: Product, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(product);
      return;
    }

    this.cartItems.update((items) =>
      items.map((item) =>
        item.product.name === product.name
          ? { ...item, quantity }
          : item
      )
    );
  }

  clearCart() {
    this.cartItems.set([]);
  }

  isInCart(product: Product) {
    return this.cartItems().some((item) => item.product.name === product.name);
  }
}
