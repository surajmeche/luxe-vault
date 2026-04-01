// ================= SIZE & COLOR SELECTION MODAL =================

// Create and show the modal for size and color selection
function showProductModal(product) {
  // Remove existing modal if any
  const existingModal = document.getElementById('productSizeColorModal');
  if (existingModal) existingModal.remove();

  // Get modal overlay template
  const overlayTemplate = document.getElementById('tpl-product-modal-overlay');
  if (!overlayTemplate) {
    console.warn('Template tpl-product-modal-overlay not found');
    return;
  }

  // Get modal content template
  const contentTemplate = document.getElementById('tpl-product-modal');
  if (!contentTemplate) {
    console.warn('Template tpl-product-modal not found');
    return;
  }

  // Create modal overlay
  const modal = overlayTemplate.content.cloneNode(true).querySelector('.product-modal-overlay');
  
  // Create modal content
  const modalContent = contentTemplate.content.cloneNode(true);
  
  modalContent.querySelector('.modal-title').textContent = product.name;
  modalContent.querySelector('.modal-price').textContent = `Rs ${product.price}`;

  // Update button text based on action
  const actionBtn = modalContent.querySelector('.modal-btn-add-cart');
  if (window.redirectToCheckout) {
    actionBtn.textContent = 'BUY NOW';
  } else {
    actionBtn.textContent = 'Add to Cart';
  }

  // Color Selection
  const colorsContainer = modalContent.getElementById('modalColors');
  const noColorsMsg = modalContent.querySelector('.no-colors-msg');
  if (product.colors && product.colors.length > 0) {
    product.colors.forEach((color, idx) => {
      const btn = document.createElement('button');
      btn.className = 'modal-option-btn' + (idx === 0 ? ' active' : '');
      btn.dataset.color = color;
      btn.textContent = color;
      colorsContainer.appendChild(btn);
    });
  } else {
    noColorsMsg.style.display = 'block';
  }

  // Size Selection
  const sizesContainer = modalContent.getElementById('modalSizes');
  const noSizesMsg = modalContent.querySelector('.no-sizes-msg');
  if (product.sizes && product.sizes.length > 0) {
    product.sizes.forEach((size, idx) => {
      const btn = document.createElement('button');
      btn.className = 'modal-option-btn' + (idx === 0 ? ' active' : '');
      btn.dataset.size = size;
      btn.textContent = size;
      sizesContainer.appendChild(btn);
    });
  } else {
    noSizesMsg.style.display = 'block';
  }

  modal.appendChild(modalContent);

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

    if (typeof cartManager !== 'undefined') {
      cartManager.addToCart(cartProduct);
    } else if (typeof CartManager !== 'undefined') {
      const cm = new CartManager();
      cm.addToCart(cartProduct);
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
