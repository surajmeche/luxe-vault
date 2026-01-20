// ================= SIZE & COLOR SELECTION MODAL =================

// Create and show the modal for size and color selection
function showProductModal(product) {
  // Remove existing modal if any
  const existingModal = document.getElementById('productSizeColorModal');
  if (existingModal) existingModal.remove();

  // Create modal HTML
  const modal = document.createElement('div');
  modal.id = 'productSizeColorModal';
  modal.className = 'product-modal-overlay';
  modal.innerHTML = `
    <div class="product-modal-content">
      <button class="modal-close-btn">&times;</button>
      <h4 class="modal-title">${product.name}</h4>
      <p class="modal-price">Rs ${product.price}</p>

      <!-- Color Selection -->
      <div class="modal-section">
        <label class="modal-label">Select Color *</label>
        <div class="modal-options" id="modalColors">
          ${product.colors ? product.colors.map((color, idx) => `
            <button class="modal-option-btn${idx === 0 ? ' active' : ''}" data-color="${color}">
              ${color}
            </button>
          `).join('') : '<p class="text-muted">No colors available</p>'}
        </div>
      </div>

      <!-- Size Selection -->
      <div class="modal-section">
        <label class="modal-label">Select Size *</label>
        <div class="modal-options" id="modalSizes">
          ${product.sizes ? product.sizes.map((size, idx) => `
            <button class="modal-option-btn${idx === 0 ? ' active' : ''}" data-size="${size}">
              ${size}
            </button>
          `).join('') : '<p class="text-muted">No sizes available</p>'}
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="modal-actions">
        <button class="modal-btn modal-btn-cancel">Cancel</button>
        <button class="modal-btn modal-btn-add-cart">Add to Cart</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Get selected values
  let selectedColor = product.colors ? product.colors[0] : null;
  let selectedSize = product.sizes ? product.sizes[0] : null;

  // Color selection
  const colorBtns = modal.querySelectorAll('#modalColors .modal-option-btn');
  colorBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      colorBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      selectedColor = this.dataset.color;
    });
  });

  // Size selection
  const sizeBtns = modal.querySelectorAll('#modalSizes .modal-option-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      sizeBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      selectedSize = this.dataset.size;
    });
  });

  // Close modal
  const closeBtn = modal.querySelector('.modal-close-btn');
  const cancelBtn = modal.querySelector('.modal-btn-cancel');
  
  function closeModal() {
    modal.remove();
  }

  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  // Click outside modal to close
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Add to cart
  const addCartBtn = modal.querySelector('.modal-btn-add-cart');
  addCartBtn.addEventListener('click', function() {
    if (!selectedColor || !selectedSize) {
      alert('Please select both color and size');
      return;
    }

    const cartProduct = {
      name: product.name,
      price: product.price,
      desc: product.desc,
      images: product.images,
      size: selectedSize,
      color: selectedColor
    };

    if (typeof CartManager !== 'undefined') {
      const cartManager = new CartManager();
      cartManager.addToCart(cartProduct);
    }

    closeModal();

    // If BUY button was clicked, redirect to checkout
    if (window.redirectToCheckout) {
      window.redirectToCheckout = false;
      setTimeout(() => {
        window.location.href = 'checkout.html';
      }, 500);
    }
  });
}
