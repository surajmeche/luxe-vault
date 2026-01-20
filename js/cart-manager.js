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
        size: product.size || 'N/A',
        color: product.color || 'N/A',
        quantity: 1,
        id: Date.now() // Simple unique ID
      });
    }

    this.saveCart();
    this.showNotification(`${product.name} added to cart!`);
  }

  // Remove item from cart
  removeFromCart(itemId) {
    this.cartItems = this.cartItems.filter(item => item.id !== itemId);
    this.saveCart();
  }

  // Update quantity
  updateQuantity(itemId, quantity) {
    const item = this.cartItems.find(item => item.id === itemId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart();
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
    // Add event listeners to all ADD TO CART buttons
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('cart-btn') || e.target.classList.contains('add-cart-btn')) {
        const card = e.target.closest('.card-item');
        if (card) {
          const product = this.extractProductFromCard(card);
          this.addToCart(product);
        }
      }
    });

    // Update cart badge on page load and whenever cart changes
    this.updateCartBadge();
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
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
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
    let badge = document.querySelector('.cart-badge');
    const count = this.getCartCount();

    if (count > 0) {
      if (!badge) {
        // Create badge if it doesn't exist
        const cartIcon = document.querySelector('[data-cart-icon]');
        if (cartIcon) {
          badge = document.createElement('span');
          badge.className = 'cart-badge';
          badge.style.cssText = `
            position: absolute;
            top: -8px;
            right: -8px;
            background-color: #C9A24D;
            color: white;
            border-radius: 50%;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: bold;
          `;
          cartIcon.style.position = 'relative';
          cartIcon.appendChild(badge);
        }
      }
      if (badge) badge.textContent = count;
    } else {
      if (badge) badge.remove();
    }
  }
}

// Initialize cart manager when DOM is ready
let cartManager;
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    cartManager = new CartManager();
  });
} else {
  cartManager = new CartManager();
}
