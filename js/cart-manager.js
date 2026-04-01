// ================= CART MANAGER =================
// This file handles all cart-related functionality across all pages

class CartManager {
  constructor() {
    this.cartItems = this.loadCart();
    this.initializeCartEvents();
  }

  // Load cart from localStorage
  loadCart() {
    const saved = localStorage.getItem('ecommerceCart');
    return saved ? JSON.parse(saved) : [];
  }

  // Save cart to localStorage
  saveCart() {
    localStorage.setItem('ecommerceCart', JSON.stringify(this.cartItems));
  }

  // Add item to cart
  addToCart(product) {
    // Validate that size and color are specified (not N/A or empty)
    if (!product.size || product.size === 'N/A' || !product.color || product.color === 'N/A') {
      alert('Please select size and color before adding to cart');
      return;
    }

    // Check if item already exists in cart (including size and color)
    const existingItem = this.cartItems.find(item =>
      item.name === product.name &&
      item.price === product.price &&
      item.size === product.size &&
      item.color === product.color
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cartItems.push({
        name: product.name,
        price: product.price,
        image: product.images[0],
        description: product.desc,
        size: product.size,
        color: product.color,
        quantity: 1,
        id: Date.now() // Simple unique ID
      });
    }

    this.saveCart();
    this.updateCartBadge();
    this.showNotification(`${product.name} added to cart!`);
  }

  // Remove item from cart
  removeFromCart(itemId) {
    this.cartItems = this.cartItems.filter(item => item.id !== itemId);
    this.saveCart();
    this.updateCartBadge();
  }

  // Update quantity
  updateQuantity(itemId, quantity) {
    const item = this.cartItems.find(item => item.id === itemId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
      this.updateCartBadge();
    }
  }

  // Get cart count
  getCartCount() {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  // Get cart total
  getCartTotal() {
    return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // Initialize cart event listeners
  initializeCartEvents() {
    // Note: Add to cart buttons are now handled by product-modal.js
    // This ensures users must select size and color before adding to cart

    // Update cart badge on page load and whenever cart changes
    this.updateCartBadge();

    // Also update badge after templates are loaded (navbar loads via template.js)
    document.addEventListener('templatesLoaded', () => {
      this.updateCartBadge();
    });
  }

  // Extract product data from card element
  extractProductFromCard(card) {
    const img = card.querySelector('img');
    const name = card.querySelector('h5')?.textContent || 'Unknown Product';
    const priceText = card.querySelector('.price')?.textContent || '$0';
    const price = parseInt(priceText.replace(/[^\d]/g, ''));
    const desc = card.querySelector('.card-info span')?.textContent || 'No description';

    return {
      name,
      price,
      desc,
      images: [img?.src || 'https://via.placeholder.com/200']
    };
  }

  // Show notification
  showNotification(message) {
    // Get notification template
    const template = document.getElementById('tpl-cart-notification');
    if (!template) {
      console.warn('Template tpl-cart-notification not found');
      return;
    }

    // Create notification element from template
    const notification = template.content.cloneNode(true).querySelector('.cart-notification');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background-color: #C9A24D;
      color: white;
      padding: 15px 20px;
      border-radius: 5px;
      z-index: 10000;
      font-weight: bold;
      animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // Add animation
    const style = document.createElement('style');
    if (!document.querySelector('style[data-cart-animation]')) {
      style.setAttribute('data-cart-animation', 'true');
      style.textContent = `
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `;
      document.head.appendChild(style);
    }

    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  // Update cart badge in navbar
  updateCartBadge() {
    const count = this.getCartCount();
    const cartWrapper = document.querySelector('[data-cart-icon]');
    
    if (!cartWrapper) return;

    let badge = cartWrapper.querySelector('.cart-badge-amazon');
    if (badge) {
      badge.textContent = count;
      // Always show for the Amazon-style 0
      badge.style.display = 'block'; 
    }
  }
}

// Initialize cart manager when DOM is ready
let cartManager;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    cartManager = new CartManager();
    console.log('CartManager initialized on DOMContentLoaded');
  });
} else {
  cartManager = new CartManager();
  console.log('CartManager initialized immediately');
}
