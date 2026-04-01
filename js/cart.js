// Display cart items on page load
function displayCartItems() {
  console.log('displayCartItems called');
  
  // Check if cartManager exists
  if (typeof cartManager === 'undefined') {
    console.error('cartManager not initialized yet');
    return;
  }

  console.log('cartManager exists, items:', cartManager.cartItems);

  const cartContainer = document.getElementById('cartItems');
  if (!cartContainer) {
    console.error('cartItems container not found');
    return;
  }

  cartContainer.innerHTML = ''; // Clear existing items

  if (cartManager.cartItems.length === 0) {
    console.log('Cart is empty, showing empty template');
    const emptyTemplate = document.getElementById('tpl-empty-cart');
    if (emptyTemplate) {
      cartContainer.appendChild(emptyTemplate.content.cloneNode(true));
    } else {
      console.error('Template tpl-empty-cart not found');
      // Fallback: show a simple message
      cartContainer.innerHTML = '<p class="text-center text-muted" style="padding: 40px; color: #D4AE8A;">Your cart is empty</p>';
    }
    recalculateTotals();
    return;
  }

  console.log('Cart has items, rendering...');
  const template = document.getElementById('tpl-cart-item');
  if (!template) {
    console.error('Template tpl-cart-item not found');
    return;
  }

  cartManager.cartItems.forEach(item => {
    console.log('Rendering item:', item);
    const cartItem = template.content.cloneNode(true).querySelector('.cart-item');
    cartItem.dataset.itemId = item.id;

    cartItem.querySelector('.item-image').src = item.image;
    cartItem.querySelector('.item-image').alt = item.name;
    cartItem.querySelector('.item-name').textContent = item.name;
    cartItem.querySelector('.item-desc').textContent = item.description || "by Author";
    cartItem.querySelector('.item-size').textContent = item.size || 'Standard';
    cartItem.querySelector('.item-color').textContent = item.color || 'Default';

    const qtySelect = cartItem.querySelector('.qty-select');
    // Ensure dropdown value matches item quantity
    if (item.quantity > 10) {
      const newOption = document.createElement('option');
      newOption.value = item.quantity;
      newOption.text = `Qty: ${item.quantity}`;
      qtySelect.appendChild(newOption);
    }
    qtySelect.value = item.quantity;
    
    qtySelect.addEventListener('change', (e) => {
      updateQuantityDropdown(item.id, parseInt(e.target.value));
    });

    cartItem.querySelector('.price').textContent = `Rs ${item.price}`;
    
    const removeBtn = cartItem.querySelector('.btn-remove');
    removeBtn.style.cursor = 'pointer';
    removeBtn.onclick = () => removeFromCart(item.id);

    cartContainer.appendChild(cartItem);
  });

  recalculateTotals();
  console.log('Cart rendering complete');
}

function updateQuantityDropdown(itemId, newQty) {
  const item = cartManager.cartItems.find(i => i.id === itemId);
  if (item && newQty > 0) {
    cartManager.updateQuantity(itemId, newQty);
    displayCartItems();
  } else if (newQty === 0) {
    removeFromCart(itemId);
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
  if (typeof cartManager === 'undefined') {
    return;
  }

  const subtotal = cartManager.getCartTotal();
  const itemCount = cartManager.cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const subtotalEl = document.getElementById('subtotal');
  if (subtotalEl) {
    subtotalEl.textContent = `Rs ${subtotal.toFixed(2)}`;
  }
  
  const cartCountEl = document.getElementById('cartCount');
  if (cartCountEl) {
      cartCountEl.textContent = itemCount;
  }

  const totalEl = document.getElementById('total');
  if (totalEl) {
    totalEl.textContent = `Rs ${subtotal.toFixed(2)}`;
  }
}

// Load cart items when templates load
document.addEventListener('templatesLoaded', displayCartItems);

// Also try to load on DOMContentLoaded as a fallback
document.addEventListener('DOMContentLoaded', () => {
  // Wait a bit for cartManager to initialize
  setTimeout(displayCartItems, 100);
});