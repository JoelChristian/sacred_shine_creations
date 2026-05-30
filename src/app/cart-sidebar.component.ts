import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from './cart.service';
import { Router } from '@angular/router';
import { EmailService } from './email.service';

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
  orderSuccess = false;

  @Output() close = new EventEmitter<void>();

  constructor(
    public cart: CartService,
    private router: Router,
    private emailService: EmailService
  ) {}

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

    this.orderSuccess = true;
    // Send email with order details
    this.emailService.sendOrderEmail({
      name: this.orderData.name,
      email: this.orderData.email,
      address: this.orderData.address,
      cart: this.cart.items(),
      total: this.cart.totalPrice(),
      date: new Date().toLocaleString(),
    }).catch(() => {
      // Optionally handle email errors silently
    });
  }

  closeSidebar() {
    this.close.emit();
  }

  backToHome() {
    this.close.emit();
    this.router.navigate(['/']);
  }

  // Removed cartItems() and cartService() helpers; use cart.items() and cart.totalPrice() directly
}
