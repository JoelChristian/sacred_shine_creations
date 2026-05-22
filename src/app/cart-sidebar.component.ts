import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from './cart.service';

@Component({
  selector: 'app-cart-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart-sidebar.component.html',
  styleUrls: ['./cart-sidebar.component.css'],
})
export class CartSidebarComponent {
  checkoutStep: 'cart' | 'checkout' = 'cart';
  orderData = {
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
  };
  orderPlaced = false;

  constructor(public cart: CartService) {}

  removeItem(product: any) {
    this.cart.removeFromCart(product);
  }

  updateQuantity(product: any, quantity: number) {
    const q = parseInt(String(quantity));
    if (q > 0) {
      this.cart.updateQuantity(product, q);
    }
  }

  goToCheckout() {
    this.checkoutStep = 'checkout';
  }

  goBackToCart() {
    this.checkoutStep = 'cart';
  }

  placeOrder() {
    if (!this.orderData.name || !this.orderData.email || !this.orderData.address) {
      alert('Please fill all required fields');
      return;
    }

    this.orderPlaced = true;
    setTimeout(() => {
      this.cart.clearCart();
      this.checkoutStep = 'cart';
      this.orderPlaced = false;
      this.orderData = {
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
      };
    }, 3000);
  }
}
