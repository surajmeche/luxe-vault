// Update shipping cost based on delivery method
let deliveryMethod;

document.addEventListener('templatesLoaded', function() {
  deliveryMethod = document.getElementById('deliveryMethod');
  if (deliveryMethod) {
    deliveryMethod.addEventListener('change', function() {
      updateShippingCost();
    });
  }
  loadOrderSummary();
});

function updateShippingCost() {
  if (!deliveryMethod) return;
  const method = deliveryMethod.value;
  const summaryShipping = document.getElementById('summaryShipping');
  
  let shippingCost = 140;
  if (method === 'express') {
    shippingCost = 300;
  } else if (method === 'overnight') {
    shippingCost = 500;
  }

  if (summaryShipping) {
    summaryShipping.textContent = `Rs ${shippingCost}`;
  }
  updateOrderTotal();
}

function updateOrderTotal() {
  if (typeof cartManager === 'undefined') return;
  
  const subtotal = cartManager.getCartTotal();
  const method = deliveryMethod ? deliveryMethod.value : 'standard';
  let shipping = 140;
  
  if (method === 'express') {
    shipping = 300;
  } else if (method === 'overnight') {
    shipping = 500;
  }

  const tax = 0; // No tax for now
  const total = subtotal + shipping + tax;

  const summarySubtotal = document.getElementById('summarySubtotal');
  const summaryShipping = document.getElementById('summaryShipping');
  const summaryTax = document.getElementById('summaryTax');
  const summaryTotal = document.getElementById('summaryTotal');
  
  if (summarySubtotal) summarySubtotal.textContent = `Rs ${subtotal.toFixed(2)}`;
  if (summaryShipping) summaryShipping.textContent = `Rs ${shipping}`;
  if (summaryTax) summaryTax.textContent = `Rs ${tax}`;
  if (summaryTotal) summaryTotal.textContent = `Rs ${total.toFixed(2)}`;
}

function loadOrderSummary() {
  const orderItemsDiv = document.getElementById('orderItems');
  if (!orderItemsDiv) return;
  
  orderItemsDiv.innerHTML = '';

  if (typeof cartManager === 'undefined' || cartManager.cartItems.length === 0) {
    const emptyCheckout = document.getElementById('emptyCheckout');
    const checkoutContent = document.getElementById('checkoutContent');
    if (emptyCheckout) emptyCheckout.style.display = 'block';
    if (checkoutContent) checkoutContent.style.display = 'none';
    return;
  }

  const checkoutContent = document.getElementById('checkoutContent');
  if (checkoutContent) checkoutContent.style.display = 'flex';

  const template = document.getElementById('tpl-checkout-item');
  if (!template) {
    console.warn('Template tpl-checkout-item not found');
    return;
  }

  cartManager.cartItems.forEach(item => {
    const itemTotal = item.price * item.quantity;
    const orderItem = template.content.cloneNode(true).querySelector('.order-item');
    
    orderItem.querySelector('.item-name').textContent = item.name;
    orderItem.querySelector('.item-size').textContent = item.size;
    orderItem.querySelector('.item-color').textContent = item.color;
    orderItem.querySelector('.item-quantity').textContent = item.quantity;
    orderItem.querySelector('.item-price').textContent = `Rs ${itemTotal.toFixed(2)}`;
    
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
  const deliveryMethodValue = document.getElementById('deliveryMethod').value;
  const termsCheckbox = document.getElementById('termsCheckbox').checked;

  // Basic validation
  if (!firstName || !lastName || !email || !phone || !address || !city || !zipcode || !country) {
    alert('Please fill in all required fields');
    return;
  }

  if (!deliveryMethodValue) {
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
    delivery: deliveryMethodValue,
    subtotal: cartManager.getCartTotal(),
    shipping: getShippingCost(deliveryMethodValue),
    total: cartManager.getCartTotal() + getShippingCost(deliveryMethodValue)
  };

  // Save order to localStorage
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));

  // Clear cart
  cartManager.cartItems = [];
  cartManager.saveCart();

  // Show success message
  const successMessage = document.getElementById('successMessage');
  const checkoutContent = document.getElementById('checkoutContent');
  if (successMessage) successMessage.classList.add('show');
  if (checkoutContent) checkoutContent.style.display = 'none';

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
