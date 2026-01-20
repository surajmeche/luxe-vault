// ================= EXTRACT YOUTUBE VIDEO ID =================
function getYoutubeVideoId(url) {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

// ================= GET URL PARAMETER AND UPDATE PAGE =================
function getProductFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));
  
  // Search through all products from script.js
  if (typeof products !== 'undefined') {
    for (let arr of [products, manProducts, womanProducts, perfumeProducts, watchProducts, shoesProducts, bagProducts]) {
      if (arr) {
        const product = arr.find(p => p.id === productId);
        if (product) return product;
      }
    }
  }
  return null;
}

function updateProductDisplay(product) {
  if (!product) return;

  // Update title
  const titleEl = document.querySelector('.product-title');
  if (titleEl) titleEl.textContent = product.name;

  // Update price
  const priceEl = document.querySelector('.price');
  if (priceEl) priceEl.textContent = `Rs ${product.price}`;

  // Update description
  const descEl = document.querySelector('.product-desc');
  if (descEl) descEl.textContent = product.desc;

  // Update stock
  const stockCountEl = document.getElementById('stock-count');
  if (stockCountEl && product.stock) {
    stockCountEl.textContent = product.stock;
  }

  // Update colors
  if (product.colors && product.colors.length > 0) {
    const colorOptionsContainer = document.getElementById('color-options');
    if (colorOptionsContainer) {
      colorOptionsContainer.innerHTML = '';
      product.colors.forEach((color, index) => {
        const colorBtn = document.createElement('button');
        colorBtn.className = 'color-btn' + (index === 0 ? ' active' : '');
        colorBtn.textContent = color;
        colorBtn.dataset.color = color;
        colorBtn.addEventListener('click', function(e) {
          e.preventDefault();
          document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
          this.classList.add('active');
        });
        colorOptionsContainer.appendChild(colorBtn);
      });
    }
  }

  // Update sizes
  if (product.sizes && product.sizes.length > 0) {
    const sizeOptionsContainer = document.getElementById('size-options');
    if (sizeOptionsContainer) {
      sizeOptionsContainer.innerHTML = '';
      product.sizes.forEach((size, index) => {
        const sizeBtn = document.createElement('button');
        sizeBtn.className = 'size-btn' + (index === 0 ? ' active' : '');
        sizeBtn.textContent = size;
        sizeBtn.dataset.size = size;
        sizeBtn.addEventListener('click', function(e) {
          e.preventDefault();
          document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
          this.classList.add('active');
        });
        sizeOptionsContainer.appendChild(sizeBtn);
      });
    }
  }

  // Update main image
  const mainImg = document.getElementById('mainImg');
  if (mainImg && product.images && product.images[0]) {
    mainImg.src = product.images[0];
    mainImg.style.display = 'block';
  }

  // Update thumbnails with images and video
  const thumbsContainer = document.getElementById('info-img-section');
  if (thumbsContainer && product.images && product.images.length > 0) {
    thumbsContainer.innerHTML = '';
    
    // Add image thumbnails (max 4)
    const maxImages = Math.min(4, product.images.length);
    for (let i = 0; i < maxImages; i++) {
      const img = product.images[i];
      const thumbImg = document.createElement('img');
      thumbImg.src = img;
      thumbImg.alt = `thumbnail ${i + 1}`;
      thumbImg.className = 'img-fluid thumb';
      thumbImg.dataset.type = 'image';
      thumbImg.dataset.src = img;
      
      // Add active class to first image
      if (i === 0) {
        thumbImg.classList.add('active');
      }
      
      thumbsContainer.appendChild(thumbImg);
    }
    
    // Add video thumbnail if product has video
    if (product.video) {
      const videoId = getYoutubeVideoId(product.video);
      if (videoId) {
        const videoThumb = document.createElement('img');
        // YouTube video thumbnail URL
        videoThumb.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        videoThumb.alt = 'video';
        videoThumb.className = 'img-fluid thumb';
        videoThumb.dataset.type = 'video';
        videoThumb.dataset.src = videoId;
        videoThumb.style.position = 'relative';
        thumbsContainer.appendChild(videoThumb);
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', function () {
  // Get product from URL and update display
  const product = getProductFromURL();
  if (product) {
    updateProductDisplay(product);
  }

  // ================= IMAGE/VIDEO GALLERY =================
  const mainImg = document.getElementById('mainImg');
  const mainVideo = document.getElementById('mainVideo');
  const thumbsContainer = document.getElementById('info-img-section');

  function updateDisplay(thumb) {
    const thumbs = document.querySelectorAll('.thumb');
    thumbs.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');

    const type = thumb.dataset.type || 'image';
    const src = thumb.dataset.src;

    if (type === 'image') {
      mainImg.src = src;
      mainImg.style.display = 'block';
      mainVideo.style.display = 'none';
    } else if (type === 'video') {
      // src is the YouTube video ID
      const iframeSrc = `https://www.youtube.com/embed/${src}?autoplay=0`;
      mainVideo.src = iframeSrc;
      mainVideo.style.display = 'block';
      mainImg.style.display = 'none';
    }
  }

  // Add event listeners to thumbnails
  if (thumbsContainer) {
    thumbsContainer.addEventListener('mouseover', function(e) {
      if (e.target.classList.contains('thumb')) {
        updateDisplay(e.target);
      }
    });

    thumbsContainer.addEventListener('click', function(e) {
      if (e.target.classList.contains('thumb')) {
        updateDisplay(e.target);
      }
    });
  }

  // ================= ADD TO CART =================
  const addToCartBtn = document.querySelector('.cart');
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      // Get selected size and color
      const selectedSizeBtn = document.querySelector('.size-btn.active');
      const selectedColorBtn = document.querySelector('.color-btn.active');
      
      if (!selectedSizeBtn || !selectedColorBtn) {
        alert('Please select both size and color');
        return;
      }

      const product = {
        name: document.querySelector('.product-title').textContent,
        price: parseInt(
          document.querySelector('.price').textContent.replace(/[^\d]/g, '')
        ),
        desc: document.querySelector('.product-desc').textContent,
        images: [mainImg.src],
        size: selectedSizeBtn.dataset.size,
        color: selectedColorBtn.dataset.color
      };

      if (typeof CartManager !== 'undefined') {
        const cartManager = new CartManager();
        cartManager.addToCart(product);
      }
    });
  }

  // ================= BUY BUTTON =================
  const buyBtn = document.querySelector('.buy');
  if (buyBtn) {
    buyBtn.addEventListener('click', () => {
      // Get selected size and color
      const selectedSizeBtn = document.querySelector('.size-btn.active');
      const selectedColorBtn = document.querySelector('.color-btn.active');
      
      if (!selectedSizeBtn || !selectedColorBtn) {
        alert('Please select both size and color');
        return;
      }

      const product = {
        name: document.querySelector('.product-title').textContent,
        price: parseInt(
          document.querySelector('.price').textContent.replace(/[^\d]/g, '')
        ),
        desc: document.querySelector('.product-desc').textContent,
        images: [mainImg.src],
        size: selectedSizeBtn.dataset.size,
        color: selectedColorBtn.dataset.color
      };

      if (typeof CartManager !== 'undefined') {
        const cartManager = new CartManager();
        cartManager.addToCart(product);
      }
      
      window.location.href = 'checkout.html';
    });
  }
});
