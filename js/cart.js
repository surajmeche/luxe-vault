
  // Display cart items on page load
  function displayCartItems() {
    const cartContainer = document.getElementById('cartItems');
    cartContainer.innerHTML = ''; // Clear existing items

    if (cartManager.cartItems.length === 0) {
      cartContainer.innerHTML = '<p class="text-center text-muted">Your cart is empty</p>';
      return;
    }

    cartManager.cartItems.forEach(item => {
      const cartItem = document.createElement('div');
      cartItem.className = 'list-group-item d-flex justify-content-between align-items-center';
      cartItem.dataset.itemId = item.id;

      cartItem.innerHTML = `
        <div class="d-flex align-items-center">
          <img src="${item.image}" alt="${item.name}" class="rounded me-3" style="width: 80px; height: 80px; object-fit: cover;">
          <div>
            <h6 class="mb-0">${item.name}</h6>
            <small class="text-muted">${item.description}</small>
            <small class="text-muted d-block">Size: <strong>${item.size}</strong> | Color: <strong>${item.color}</strong></small>
          </div>
        </div>
        <div class="d-flex align-items-center">
          <button class="btn btn-sm btn-outline-secondary me-2" onclick="decreaseQuantity(${item.id})">-</button>
          <span class="mx-2 quantity">${item.quantity}</span>
          <button class="btn btn-sm btn-outline-secondary ms-2" onclick="increaseQuantity(${item.id})">+</button>
          <span class="ms-4 fw-bold price">Rs ${item.price}</span>
          <button class="btn btn-sm btn-outline-danger ms-3" onclick="removeFromCart(${item.id})">
            <span class="material-symbols-outlined" style="font-size:1rem;">delete</span>
          </button>
        </div>
      `;

      cartContainer.appendChild(cartItem);
    });

    recalculateTotals();
  }

  function increaseQuantity(itemId) {
    const item = cartManager.cartItems.find(i => i.id === itemId);
    if (item) {
      cartManager.updateQuantity(itemId, item.quantity + 1);
      displayCartItems();
    }
  }

  function decreaseQuantity(itemId) {
    const item = cartManager.cartItems.find(i => i.id === itemId);
    if (item && item.quantity > 1) {
      cartManager.updateQuantity(itemId, item.quantity - 1);
      displayCartItems();
    }
  }

  function removeFromCart(itemId) {
    if (confirm('Are you sure you want to remove this item?')) {
      cartManager.removeFromCart(itemId);
      cartManager.updateCartBadge();
      displayCartItems();
    }
  }

  function recalculateTotals() {
    const subtotal = cartManager.getCartTotal();
    const shipping = 10;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = `Rs ${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `Rs ${total.toFixed(2)}`;
  }

  // Load cart items when page loads
  document.addEventListener('DOMContentLoaded', displayCartItems);