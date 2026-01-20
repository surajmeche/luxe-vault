// ================= CATEGORY PRODUCTS =================
// Define products for each category page
const categoryProducts = {
  'deal.html': [], // Will be populated with products array
  'clothes.html': [], // Will be populated with manProducts + womanProducts
  'shoes.html': [], // Will be populated with shoesProducts
  'perfume.html': [], // Will be populated with perfumeProducts
  'watch.html': [], // Will be populated with watchProducts
  'bag.html': [] // Will be populated with bagProducts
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

// Initialize on load
document.addEventListener('DOMContentLoaded', initializeCategoryProducts);
