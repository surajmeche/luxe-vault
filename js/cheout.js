
  // Update shipping cost based on delivery method
  const deliveryMethod = document.getElementById('deliveryMethod');

  deliveryMethod.addEventListener('change', function() {
    updateShippingCost();
  });

  function updateShippingCost() {
    const method = deliveryMethod.value;
    const summaryShipping = document.getElementById('summaryShipping');
    
    let shippingCost = 140;
    if (method === 'express') {
      shippingCost = 300;
    } else if (method === 'overnight') {
      shippingCost = 500;
    }

    summaryShipping.textContent = `Rs ${shippingCost}`;
    updateOrderTotal();
  }

  function updateOrderTotal() {
    const subtotal = cartManager.getCartTotal();
    const method = deliveryMethod.value;
    let shipping = 140;
    
    if (method === 'express') {
      shipping = 300;
    } else if (method === 'overnight') {
      shipping = 500;
    }

    const tax = 0; // No tax for now
    const total = subtotal + shipping + tax;

    document.getElementById('summarySubtotal').textContent = `Rs ${subtotal.toFixed(2)}`;
    document.getElementById('summaryShipping').textContent = `Rs ${shipping}`;
    document.getElementById('summaryTax').textContent = `Rs ${tax}`;
    document.getElementById('summaryTotal').textContent = `Rs ${total.toFixed(2)}`;
  }

  function loadOrderSummary() {
    const orderItemsDiv = document.getElementById('orderItems');
    orderItemsDiv.innerHTML = '';

    if (cartManager.cartItems.length === 0) {
      document.getElementById('emptyCheckout').style.display = 'block';
      document.getElementById('checkoutContent').style.display = 'none';
      return;
    }

    document.getElementById('checkoutContent').style.display = 'flex';

    cartManager.cartItems.forEach(item => {
      const itemTotal = item.price * item.quantity;
      const orderItem = document.createElement('div');
      orderItem.className = 'order-item';
      orderItem.innerHTML = `
        <div class="item-info">
          <div class="item-name">${item.name}</div>
          <div class="item-details">Size: <strong>${item.size}</strong> | Color: <strong>${item.color}</strong></div>
          <div class="item-qty">Qty: ${item.quantity}</div>
        </div>
        <div class="item-price">Rs ${itemTotal.toFixed(2)}</div>
      `;
      orderItemsDiv.appendChild(orderItem);
    });

    updateOrderTotal();
  }

  function placeOrder() {
    // Validate form
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const zipcode = document.getElementById('zipcode').value.trim();
    const country = document.getElementById('country').value.trim();
    const deliveryMethod = document.getElementById('deliveryMethod').value;
    const termsCheckbox = document.getElementById('termsCheckbox').checked;

    // Basic validation
    if (!firstName || !lastName || !email || !phone || !address || !city || !zipcode || !country) {
      alert('Please fill in all required fields');
      return;
    }

    if (!deliveryMethod) {
      alert('Please select a delivery method');
      return;
    }

    if (!termsCheckbox) {
      alert('Please agree to the Terms & Conditions');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Create order object
    const order = {
      id: 'ORD-' + Date.now(),
      date: new Date().toLocaleDateString(),
      customer: {
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        address: address,
        city: city,
        zipcode: zipcode,
        country: country,
        state: document.getElementById('state').value.trim()
      },
      items: cartManager.cartItems,
      delivery: deliveryMethod,
      subtotal: cartManager.getCartTotal(),
      shipping: getShippingCost(deliveryMethod),
      total: cartManager.getCartTotal() + getShippingCost(deliveryMethod)
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    cartManager.cartItems = [];
    cartManager.saveCart();

    // Show success message
    document.getElementById('successMessage').classList.add('show');
    document.getElementById('checkoutContent').style.display = 'none';

    // Redirect after 3 seconds
    setTimeout(() => {
      window.location.href = 'index2.html';
    }, 3000);
  }

  function getShippingCost(method) {
    if (method === 'express') return 300;
    if (method === 'overnight') return 500;
    return 140;
  }

  // Load order summary when page loads
  document.addEventListener('DOMContentLoaded', loadOrderSummary);