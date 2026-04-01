// ================= CATEGORY PRODUCTS =================//
const categoryProducts = {
  'deal.html': [],
  'clothes.html': [],
  'shoes.html': [],
  'perfume.html': [],
  'watch.html': [],
  'bag.html': []
};

// Mapping of pages to grid container IDs
const pageGridMapping = {
  'deal.html': 'cards-wrapper',
  'clothes.html': 'cards-wrapper',
  'shoes.html': 'shoes-grid',
  'perfume.html': 'products-grid',
  'watch.html': 'watch-grid',
  'bag.html': 'bag-grid'
};

// Function to initialize category products
function initializeCategoryProducts() {
  if (typeof products !== 'undefined') {
    categoryProducts['deal.html'] = products;
  }
  if (typeof manProducts !== 'undefined' && typeof womanProducts !== 'undefined') {
    categoryProducts['clothes.html'] = [...manProducts, ...womanProducts];
  }
  if (typeof shoesProducts !== 'undefined') {
    categoryProducts['shoes.html'] = shoesProducts;
  }
  if (typeof perfumeProducts !== 'undefined') {
    categoryProducts['perfume.html'] = perfumeProducts;
  }
  if (typeof watchProducts !== 'undefined') {
    categoryProducts['watch.html'] = watchProducts;
  }
  if (typeof bagProducts !== 'undefined') {
    categoryProducts['bag.html'] = bagProducts;
  }
}

// Get current page and products
const currentPage = window.location.pathname.split('/').pop() || 'index2.html';
let allProductsForPage = [];
let currentGridId = 'products-grid'; // default

// Helper function to find product by ID across all arrays
function findProductById(productId) {
  if (typeof products !== 'undefined') {
    const found = products.find(p => p.id === productId);
    if (found) return found;
  }
  if (typeof manProducts !== 'undefined') {
    const found = manProducts.find(p => p.id === productId);
    if (found) return found;
  }
  if (typeof womanProducts !== 'undefined') {
    const found = womanProducts.find(p => p.id === productId);
    if (found) return found;
  }
  if (typeof shoesProducts !== 'undefined') {
    const found = shoesProducts.find(p => p.id === productId);
    if (found) return found;
  }
  if (typeof perfumeProducts !== 'undefined') {
    const found = perfumeProducts.find(p => p.id === productId);
    if (found) return found;
  }
  if (typeof watchProducts !== 'undefined') {
    const found = watchProducts.find(p => p.id === productId);
    if (found) return found;
  }
  if (typeof bagProducts !== 'undefined') {
    const found = bagProducts.find(p => p.id === productId);
    if (found) return found;
  }
  return null;
}

// Add CSS for number input styling
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  input[type="number"] {
    color: #C9A24D !important;
    font-weight: 600;
  }
  input[type="number"]::placeholder {
    color: #C9A24D !important;
    opacity: 0.7;
  }
  input[type="number"]::-webkit-outer-spin-button,
  input[type="number"]::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type="number"] {
    -moz-appearance: textfield;
  }
`;
document.head.appendChild(styleSheet);

// ================= FILTER FUNCTIONALITY =================
document.addEventListener('templatesLoaded', function() {
  initializeCategoryProducts();
  allProductsForPage = categoryProducts[currentPage] || [];
  currentGridId = pageGridMapping[currentPage] || 'products-grid';
  
  console.log('Page:', currentPage, '| Products:', allProductsForPage.length, '| Grid ID:', currentGridId);
  setupFilters();
});

function setupFilters() {
  const isLandingPage = currentPage === 'index2.html' || !currentPage.includes('.html');
  
  if (!isLandingPage) {
    // Show all products initially (for category pages)
    displayProducts(allProductsForPage);
    
    // Find Apply buttons and attach click handlers
    document.querySelectorAll('button').forEach(btn => {
      if (btn.textContent.trim() === 'Apply') {
        btn.addEventListener('click', function(e) {
          e.preventDefault();
          applyFilters();
          
          // Auto-close the mobile Bootstrap dropdown after clicking apply
          const dropMenu = btn.closest('.dropdown-menu');
          if (dropMenu) {
            const toggleId = dropMenu.getAttribute('aria-labelledby');
            if (toggleId) {
              const toggleBtn = document.getElementById(toggleId);
              if (toggleBtn && typeof bootstrap !== 'undefined') {
                const bsDropdown = bootstrap.Dropdown.getInstance(toggleBtn) || new bootstrap.Dropdown(toggleBtn);
                bsDropdown.hide();
              }
            }
          }
        });
      }
    });
    
    // Real-time filter listeners disabled as requested by user
    // setupRealtimeFilters();
    
    // Setup trendy section filter links
    setupTrendyFilters();
  }
  
  // Setup search functionality (works on all pages)
  setupSearch();
}

function setupRealtimeFilters() {
  // Listen to gender radio button changes
  document.querySelectorAll('input[name="gender"]').forEach(input => {
    input.addEventListener('change', function() {
      applyFilters();
    });
  });
  
  // Listen to brand radio button changes
  document.querySelectorAll('input[name="brand"]').forEach(input => {
    input.addEventListener('change', function() {
      applyFilters();
    });
  });
  
  // Listen to price input changes - use 'input' event for real-time filtering
  document.querySelectorAll('.price-nav input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
      applyFilters();
    });
  });
  
  // Listen to discount checkbox changes
  document.querySelectorAll('.discount-nav input[type=\"checkbox\"]').forEach(input => {
    input.addEventListener('change', function() {
      applyFilters();
    });
  });
}

function setupTrendyFilters() {
  document.querySelectorAll('.trendy-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const filterType = this.getAttribute('data-filter');
      applyTrendyFilter(filterType);
    });
  });
}

function applyTrendyFilter(filterType) {
  let filtered = [...allProductsForPage];
  
  switch(filterType) {
    case 'trending':
      // Show all products (no specific filter)
      filtered = [...allProductsForPage];
      break;
    case 'new-arrivals':
      // Could filter by date if available
      break;
    case 'best-sellers':
      // Sort by popularity/sales (assuming a sales field)
      filtered.sort((a, b) => (b.sales || 0) - (a.sales || 0));
      break;
    case 'best-quality':
      // Filter by high discount/rating (quality indicator)
      filtered = filtered.filter(p => (p.discount || 0) >= 20);
      break;
    case 'sale':
      // Filter by discount availability
      filtered = filtered.filter(p => (p.discount || 0) > 0);
      break;
    case 'discount':
      // Filter by high discount
      filtered = filtered.filter(p => (p.discount || 0) >= 25);
      break;
  }
  
  console.log('Trendy filter applied:', filterType, '| Results:', filtered.length);
  displayProducts(filtered);
}

function applyFilters() {
  let filtered = [...allProductsForPage];
  
  // Filter by gender - check all radio buttons on the page
  const selectedGender = document.querySelector('input[name="gender"]:checked');
  if (selectedGender && selectedGender.value.trim() !== '') {
    filtered = filtered.filter(p => p.gender === selectedGender.value);
    console.log('Filtered by gender:', selectedGender.value, '| Results:', filtered.length);
  }
  
  // Filter by brand - check all radio buttons on the page
  const selectedBrand = document.querySelector('input[name="brand"]:checked');
  if (selectedBrand && selectedBrand.value.trim() !== '') {
    filtered = filtered.filter(p => p.brand === selectedBrand.value);
    console.log('Filtered by brand:', selectedBrand.value, '| Results:', filtered.length);
  }
  
  // Filter by price - find price inputs globally (supports both desktop sidebar and mobile dropdown)
  let minPrice = 0;
  let maxPrice = 999999;
  let priceFilterActive = false;
  
  document.querySelectorAll('input[type="number"]').forEach(input => {
    // If the element has a value typed into it
    if (input.value) {
      priceFilterActive = true;
      const isMin = input.placeholder === "0" || (input.previousElementSibling && input.previousElementSibling.textContent.includes('Min'));
      const isMax = input.placeholder === "9999" || (input.previousElementSibling && input.previousElementSibling.textContent.includes('Max'));
      
      if (isMin) minPrice = Math.max(minPrice, parseInt(input.value) || 0);
      if (isMax) maxPrice = Math.min(maxPrice, parseInt(input.value) || 999999);
    }
  });

  if (priceFilterActive && (minPrice > 0 || maxPrice < 999999)) {
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);
    console.log('Filtered by price:', minPrice, '-', maxPrice, '| Results:', filtered.length);
  }
  
  // Filter by discount & sale checkboxes globally
  const discountChecked = document.querySelector('input[name="discount"]:checked');
  const saleChecked = document.querySelector('input[name="sale"]:checked');
  
  if (discountChecked || saleChecked) {
    filtered = filtered.filter(p => {
      const discount = p.discount || 0;
      if (discountChecked && discount >= 25) return true;
      if (saleChecked && discount > 0) return true;
      return false;
    });
    console.log('Filtered by discount/sale options | Results:', filtered.length);
  }
  
  console.log('Final filtered products:', filtered.length);
  displayProducts(filtered);
}

function displayProducts(products) {
  const wrapper = document.getElementById(currentGridId);
  if (!wrapper) {
    console.warn('Container with ID "' + currentGridId + '" not found');
    return;
  }

  wrapper.innerHTML = '';

  if (products.length === 0) {
    const emptyTemplate = document.getElementById('tpl-no-products');
    if (emptyTemplate) {
      wrapper.appendChild(emptyTemplate.content.cloneNode(true));
    } else {
      console.warn('Template tpl-no-products not found');
    }
    return;
  }

  const template = document.getElementById('tpl-product-card');
  if (!template) {
    console.warn('Template tpl-product-card not found');
    return;
  }

  products.forEach(product => {
    const card = template.content.cloneNode(true).querySelector('.card-item');
    card.dataset.id = product.id;
    const mainImg = product.images && product.images.length > 0 ? product.images[0] : 'image/placeholder.jpg';

    card.querySelector('img').src = mainImg;
    card.querySelector('img').alt = product.name;
    card.querySelector('h5').textContent = product.name;
    card.querySelector('.desc').textContent = product.desc;
    card.querySelector('.price').textContent = `Rs ${product.price}`;
    
    if (currentPage === 'deal.html' && product.discount) {
      const discEl = card.querySelector('.discount');
      discEl.textContent = `${product.discount}% OFF`;
      discEl.style.display = 'inline-block';
    }

    card.addEventListener('click', function(e) {
      if (e.target.tagName === 'BUTTON') return;
      window.location.href = `info.html?id=${product.id}`;
    });

    wrapper.appendChild(card);
  });

  // Attach button handlers
  attachCardButtons();
}

function attachCardButtons(card, product) {
  if (!card) {
    // Default behavior - attach to all cards on page
    document.querySelectorAll('.buy-btn').forEach(btn => {
      btn.onclick = function(e) {
        e.stopPropagation();
        const card = this.closest('.card-item');
        const productId = parseInt(card.dataset.id);
        const foundProduct = findProductById(productId);
        
        if (foundProduct && typeof showProductModal !== 'undefined') {
          window.redirectToCheckout = true;
          showProductModal(foundProduct);
        }
      };
    });

    document.querySelectorAll('.cart-btn').forEach(btn => {
      btn.onclick = function(e) {
        e.stopPropagation();
        const card = this.closest('.card-item');
        const productId = parseInt(card.dataset.id);
        const foundProduct = findProductById(productId);
        
        if (foundProduct && typeof showProductModal !== 'undefined') {
          showProductModal(foundProduct);
        }
      };
    });
  } else {
    // Specific card provided - attach to that card's buttons
    const buyBtn = card.querySelector('.buy-btn');
    const cartBtn = card.querySelector('.cart-btn');
    
    if (buyBtn) {
      buyBtn.onclick = function(e) {
        e.stopPropagation();
        if (product && typeof showProductModal !== 'undefined') {
          window.redirectToCheckout = true;
          showProductModal(product);
        }
      };
    }
    
    if (cartBtn) {
      cartBtn.onclick = function(e) {
        e.stopPropagation();
        if (product && typeof showProductModal !== 'undefined') {
          showProductModal(product);
        }
      };
    }
  }
}

// Attach buttons for specific product (used in landing page search)
function attachCardButtonsForProduct(card, product) {
  const buyBtn = card.querySelector('.buy-btn');
  const cartBtn = card.querySelector('.cart-btn');
  
  if (buyBtn) {
    buyBtn.onclick = function(e) {
      e.stopPropagation();
      if (product && typeof showProductModal !== 'undefined') {
        window.redirectToCheckout = true;
        showProductModal(product);
      }
    };
  }
  
  if (cartBtn) {
    cartBtn.onclick = function(e) {
      e.stopPropagation();
      if (product && typeof showProductModal !== 'undefined') {
        showProductModal(product);
      }
    };
  }
}

// Helper function to clear price filter
function clearPriceFilter(button) {
  const priceNav = button.closest('.price-nav') || document.querySelector('.price-nav');
  if (priceNav) {
    const inputs = priceNav.querySelectorAll('input[type="number"]');
    inputs.forEach(input => input.value = '');
  }
}

// ================= SEARCH FUNCTIONALITY =================
function setupSearch() {
  // Find search input in navbar
  const searchInput = document.querySelector('.search-container input[type="text"]') || document.querySelector('.nav-search-input');
  const searchButton = document.querySelector('.search-button');
  
  if (!searchInput) {
    // Wait for navbar to be loaded, then try again
    console.log('Search input not found, retrying in 500ms...');
    setTimeout(() => setupSearch(), 500);
    return;
  }
  
  console.log('Search functionality initialized on page:', currentPage);
  
  // Real-time search as user types
  searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase().trim();
    console.log('Search input:', searchTerm, 'Current page:', currentPage);
    
    // Check if we're on landing page (index2.html)
    const isLandingPage = currentPage === 'index2.html' || !currentPage.includes('.html');
    
    if (searchTerm === '') {
      // If search is empty
      if (isLandingPage) {
        // On landing page, restore all products to all sections
        console.log('Restoring all landing page products');
        displayAllLandingProducts();
      } else {
        // On category page, show filtered products
        applyFilters();
      }
    } else {
      // Perform search
      if (isLandingPage) {
        // Search across all products from all categories
        console.log('Searching all products for:', searchTerm);
        searchAllProducts(searchTerm);
      } else {
        // Search only in current category
        console.log('Searching current category for:', searchTerm);
        searchCurrentCategory(searchTerm);
      }
    }
  });
  
  // Optional: Search on button click
  if (searchButton) {
    searchButton.addEventListener('click', function(e) {
      e.preventDefault();
      searchInput.focus();
    });
  }
}

// Search across all products (landing page)
function searchAllProducts(searchTerm) {
  // Combine all products from all categories
  let allProducts = [];
  
  if (typeof products !== 'undefined' && products.length > 0) {
    allProducts = allProducts.concat(products);
  }
  if (typeof manProducts !== 'undefined' && manProducts.length > 0) {
    allProducts = allProducts.concat(manProducts);
  }
  if (typeof womanProducts !== 'undefined' && womanProducts.length > 0) {
    allProducts = allProducts.concat(womanProducts);
  }
  if (typeof shoesProducts !== 'undefined' && shoesProducts.length > 0) {
    allProducts = allProducts.concat(shoesProducts);
  }
  if (typeof perfumeProducts !== 'undefined' && perfumeProducts.length > 0) {
    allProducts = allProducts.concat(perfumeProducts);
  }
  if (typeof watchProducts !== 'undefined' && watchProducts.length > 0) {
    allProducts = allProducts.concat(watchProducts);
  }
  if (typeof bagProducts !== 'undefined' && bagProducts.length > 0) {
    allProducts = allProducts.concat(bagProducts);
  }
  
  // Filter by search term
  const filtered = allProducts.filter(p => 
    (p.name && p.name.toLowerCase().includes(searchTerm)) ||
    (p.desc && p.desc.toLowerCase().includes(searchTerm)) ||
    (p.brand && p.brand.toLowerCase().includes(searchTerm))
  );
  
  console.log('Landing page search results for "' + searchTerm + '":', filtered.length);
  
  // Display in all available containers
  displaySearchResultsOnLanding(filtered);
}

// Display search results in all landing page product containers
function displaySearchResultsOnLanding(products) {
  // Show search results section and hide other sections
  const searchResultsSection = document.getElementById('search-results-section');
  const cardsSection = document.querySelector('.cards-section');
  const brandSection = document.querySelector('.brand-section');
  const manWomanSection = document.querySelector('.man-woman');
  
  if (searchResultsSection) {
    searchResultsSection.style.display = 'block';
  }
  if (cardsSection) {
    cardsSection.style.display = 'none';
  }
  if (brandSection) {
    brandSection.style.display = 'none';
  }
  if (manWomanSection) {
    manWomanSection.style.display = 'none';
  }
  
  // Display search results in dedicated container
  const searchContainer = document.getElementById('search-results-container');
  if (searchContainer) {
    if (products.length === 0) {
      const emptyTemplate = document.getElementById('tpl-no-products');
      if (emptyTemplate) {
        searchContainer.appendChild(emptyTemplate.content.cloneNode(true));
      } else {
        console.warn('Template tpl-no-products not found');
      }
    } else {
      searchContainer.innerHTML = '';
      products.forEach(product => {
        const card = createProductCard(product);
        searchContainer.appendChild(card);
      });
    }
  }
}

// Create product card element
function createProductCard(product) {
  const template = document.getElementById('tpl-product-card-search');
  if (!template) {
    console.warn('Template tpl-product-card-search not found');
    return document.createElement('div');
  }

  const card = template.content.cloneNode(true).querySelector('.card-item');
  card.dataset.id = product.id;
  const mainImg = product.images && product.images.length > 0 ? product.images[0] : 'image/placeholder.jpg';

  card.querySelector('img').src = mainImg;
  card.querySelector('img').alt = product.name;
  card.querySelector('h5').textContent = product.name;
  card.querySelector('.desc').textContent = product.desc;
  card.querySelector('.price').textContent = `Rs ${product.price}`;
  
  if (product.discount) {
    const discEl = card.querySelector('.discount');
    discEl.textContent = `${product.discount}%`;
    discEl.style.display = 'inline-block';
  }
  
  attachCardButtonsForProduct(card, product);
  return card;
}

// Restore all products on landing page
function displayAllLandingProducts() {
  // Hide search results section and show other sections
  const searchResultsSection = document.getElementById('search-results-section');
  const cardsSection = document.querySelector('.cards-section');
  const brandSection = document.querySelector('.brand-section');
  const manWomanSection = document.querySelector('.man-woman');
  
  if (searchResultsSection) {
    searchResultsSection.style.display = 'none';
  }
  if (cardsSection) {
    cardsSection.style.display = 'block';
  }
  if (brandSection) {
    brandSection.style.display = 'block';
  }
  if (manWomanSection) {
    manWomanSection.style.display = 'block';
  }
  
  // Restore original products on landing page (limited to 4 each)
  const manClothes = document.getElementById('man-clothes');
  const womanWear = document.getElementById('woman-wear');
  const cardsWrapper = document.getElementById('cards-wrapper');
  
  // Clear and restore man-clothes (first 4 only)
  if (manClothes && typeof manProducts !== 'undefined') {
    manClothes.innerHTML = '';
    manProducts.slice(0, 4).forEach(product => {
      const card = createProductCard(product);
      manClothes.appendChild(card);
    });
  }
  
  // Clear and restore woman-wear (first 4 only)
  if (womanWear && typeof womanProducts !== 'undefined') {
    womanWear.innerHTML = '';
    womanProducts.slice(0, 4).forEach(product => {
      const card = createProductCard(product);
      womanWear.appendChild(card);
    });
  }
  
  // Clear and restore cards-wrapper (first 4 only - deals/on sale)
  if (cardsWrapper && typeof products !== 'undefined') {
    cardsWrapper.innerHTML = '';
    products.slice(0, 4).forEach(product => {
      const card = createProductCard(product);
      cardsWrapper.appendChild(card);
    });
  }
}

// Search in current category (category pages)
function searchCurrentCategory(searchTerm) {
  let filtered = [...allProductsForPage];
  
  // Apply existing filters first (brand, price, discount)
  const selectedBrand = document.querySelector('input[name="brand"]:checked');
  if (selectedBrand && selectedBrand.value.trim() !== '') {
    filtered = filtered.filter(p => p.brand === selectedBrand.value);
  }
  
  // Apply price filter globally
  let minPrice = 0;
  let maxPrice = 999999;
  let priceFilterActive = false;
  
  document.querySelectorAll('input[type="number"]').forEach(input => {
    if (input.value) {
      priceFilterActive = true;
      const isMin = input.placeholder === "0" || (input.previousElementSibling && input.previousElementSibling.textContent.includes('Min'));
      const isMax = input.placeholder === "9999" || (input.previousElementSibling && input.previousElementSibling.textContent.includes('Max'));
      if (isMin) minPrice = Math.max(minPrice, parseInt(input.value) || 0);
      if (isMax) maxPrice = Math.min(maxPrice, parseInt(input.value) || 999999);
    }
  });

  if (priceFilterActive && (minPrice > 0 || maxPrice < 999999)) {
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);
  }
  
  // Apply discount filter globally
  const discountChecked = document.querySelector('input[name="discount"]:checked');
  const saleChecked = document.querySelector('input[name="sale"]:checked');
  
  if (discountChecked || saleChecked) {
    filtered = filtered.filter(p => {
      const discount = p.discount || 0;
      if (discountChecked && discount >= 25) return true;
      if (saleChecked && discount > 0) return true;
      return false;
    });
  }
  
  // Now apply search filter - search in name, desc, and brand
  filtered = filtered.filter(p => 
    (p.name && p.name.toLowerCase().includes(searchTerm)) ||
    (p.desc && p.desc.toLowerCase().includes(searchTerm)) ||
    (p.brand && p.brand.toLowerCase().includes(searchTerm))
  );
  
  console.log('Search results for "' + searchTerm + '":', filtered.length);
  displayProducts(filtered);
}

// Helper function to clear discount filter
function clearDiscountFilter(button) {
  const discountNav = button.closest('.discount-nav') || document.querySelector('.discount-nav');
  if (discountNav) {
    const inputs = discountNav.querySelectorAll('input[type="number"]');
    inputs.forEach(input => input.value = '');
  }
}
