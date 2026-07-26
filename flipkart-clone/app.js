// ─── DATA ───────────────────────────────────────────────────────────────────

const products = [
  {
    id: 1, category: 'mobiles',
    name: 'Samsung Galaxy S23 Ultra 5G (Phantom Black, 256GB)',
    price: 124999, originalPrice: 174999,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/b/n/o/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.5, reviews: 12840,
    description: 'Flagship Samsung phone with 200MP camera, S Pen, 5000mAh battery, and Snapdragon 8 Gen 2 processor.',
    badge: '29% off'
  },
  {
    id: 2, category: 'mobiles',
    name: 'Apple iPhone 15 Pro (Natural Titanium, 128GB)',
    price: 134900, originalPrice: 159900,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/6/n/d/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.7, reviews: 9200,
    description: 'Apple iPhone 15 Pro with A17 Pro chip, titanium design, 48MP main camera, and USB-C.',
    badge: '16% off'
  },
  {
    id: 3, category: 'electronics',
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    price: 24990, originalPrice: 34990,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/headphone/y/p/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.6, reviews: 5430,
    description: 'Industry-leading noise cancellation, 30-hour battery life, multipoint connection, and crystal-clear call quality.',
    badge: '29% off'
  },
  {
    id: 4, category: 'electronics',
    name: 'Apple MacBook Air M2 (8GB RAM, 256GB SSD)',
    price: 99900, originalPrice: 119900,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/laptop/r/n/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.8, reviews: 7800,
    description: 'Supercharged by M2 chip, 18-hour battery, 13.6-inch Liquid Retina display, and fanless design.',
    badge: '17% off'
  },
  {
    id: 5, category: 'fashion',
    name: 'Levi\'s Men\'s 511 Slim Fit Jeans',
    price: 1799, originalPrice: 3999,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/jean/r/n/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.2, reviews: 23100,
    description: 'Classic slim fit jeans with stretch fabric for all-day comfort. Available in multiple washes.',
    badge: '55% off'
  },
  {
    id: 6, category: 'fashion',
    name: 'Nike Air Max 270 Running Shoes',
    price: 7495, originalPrice: 12995,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/shoe/r/n/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.4, reviews: 8900,
    description: 'Nike Air Max 270 with large Air unit for all-day comfort, breathable mesh upper, and rubber outsole.',
    badge: '42% off'
  },
  {
    id: 7, category: 'home',
    name: 'Prestige Iris 750W Mixer Grinder (3 Jars)',
    price: 2299, originalPrice: 4500,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mixer-juicer-grinder/r/n/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.3, reviews: 15600,
    description: '750W motor, 3 stainless steel jars, 3-speed control with incher, and 2-year warranty.',
    badge: '49% off'
  },
  {
    id: 8, category: 'appliances',
    name: 'LG 1.5 Ton 5 Star Inverter Split AC',
    price: 35990, originalPrice: 55990,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/air-conditioner-new/r/n/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.5, reviews: 4200,
    description: 'LG Dual Inverter AC with 5-star energy rating, Wi-Fi control, auto clean, and 10-year compressor warranty.',
    badge: '36% off'
  },
  {
    id: 9, category: 'electronics',
    name: 'Samsung 55" 4K Ultra HD Smart QLED TV',
    price: 54990, originalPrice: 89990,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/television/r/n/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.4, reviews: 6700,
    description: 'Quantum Dot technology, 4K resolution, Tizen OS, built-in Alexa, and 4 HDMI ports.',
    badge: '39% off'
  },
  {
    id: 10, category: 'mobiles',
    name: 'OnePlus 12 5G (Flowy Emerald, 256GB)',
    price: 64999, originalPrice: 74999,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/r/n/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.5, reviews: 3400,
    description: 'Snapdragon 8 Gen 3, 50MP Hasselblad camera, 100W SUPERVOOC charging, and 5400mAh battery.',
    badge: '13% off'
  },
  {
    id: 11, category: 'beauty',
    name: 'Lakme Absolute Skin Natural Mousse SPF 8 Foundation',
    price: 449, originalPrice: 699,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/foundation/r/n/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.1, reviews: 18900,
    description: 'Lightweight mousse foundation with SPF 8, natural finish, and 16-hour wear.',
    badge: '36% off'
  },
  {
    id: 12, category: 'toys',
    name: 'LEGO Classic Creative Brick Box (484 Pieces)',
    price: 2999, originalPrice: 4999,
    image: 'https://rukminim2.flixcart.com/image/416/416/xif0q/block-construction/r/n/s/-original-imaghx9qkugtbfrn.jpeg?q=70',
    rating: 4.7, reviews: 7200,
    description: 'Classic LEGO set with 484 colorful bricks, storage box, and building ideas booklet.',
    badge: '40% off'
  }
];

// ─── STATE ───────────────────────────────────────────────────────────────────

let cart = JSON.parse(localStorage.getItem('fk_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('fk_wishlist') || '[]');
let currentUser = localStorage.getItem('fk_user') || null;
let currentSlide = 0;
let slideInterval;
let filteredProducts = [...products];

// ─── INIT ────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderDeals();
  renderProducts(products);
  initSlider();
  updateCartUI();
  if (currentUser) {
    document.getElementById('navUserLabel').textContent = currentUser;
  }
});

// ─── SLIDER ──────────────────────────────────────────────────────────────────

function initSlider() {
  const slides = document.getElementById('slides');
  const total = slides.children.length;
  const dotsContainer = document.getElementById('sliderDots');

  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }

  slideInterval = setInterval(nextSlide, 4000);
}

function goToSlide(index) {
  const slides = document.getElementById('slides');
  const total = slides.children.length;
  currentSlide = (index + total) % total;
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

// ─── RENDER ──────────────────────────────────────────────────────────────────

function renderDeals() {
  const deals = products.filter(p => {
    const disc = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
    return disc >= 35;
  }).slice(0, 6);
  document.getElementById('dealsGrid').innerHTML = deals.map(productCard).join('');
}

function renderProducts(list) {
  const grid = document.getElementById('productsGrid');
  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:#878787">
      <i class="fa-solid fa-box-open" style="font-size:48px;margin-bottom:12px;display:block"></i>
      No products found
    </div>`;
    return;
  }
  grid.innerHTML = list.map(productCard).join('');
}

function productCard(p) {
  const disc = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  const ratingClass = p.rating >= 4 ? '' : p.rating >= 3 ? 'low' : 'poor';
  const inWishlist = wishlist.includes(p.id);
  return `
    <div class="product-card" onclick="openProduct(${p.id})">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <img class="product-img"
        src="${p.image}"
        onerror="this.src='https://via.placeholder.com/200x180/f1f3f6/878787?text=${encodeURIComponent(p.name.split(' ').slice(0,2).join('+'))}'"
        alt="${p.name}" loading="lazy"/>
      <div class="product-name">${p.name}</div>
      <div class="product-rating">
        <span class="rating-badge ${ratingClass}">
          ${p.rating} <i class="fa-solid fa-star" style="font-size:10px"></i>
        </span>
        <span class="rating-count">(${p.reviews.toLocaleString()})</span>
      </div>
      <div class="product-price">
        <span class="price-current">₹${p.price.toLocaleString()}</span>
        <span class="price-original">₹${p.originalPrice.toLocaleString()}</span>
        <span class="price-discount">${disc}% off</span>
      </div>
      <div class="product-actions" onclick="event.stopPropagation()">
        <button class="btn-cart" onclick="addToCart(${p.id})">
          <i class="fa-solid fa-cart-plus"></i> Add to Cart
        </button>
        <button class="btn-wishlist ${inWishlist ? 'active' : ''}" onclick="toggleWishlist(${p.id}, this)">
          <i class="fa-${inWishlist ? 'solid' : 'regular'} fa-heart"></i>
        </button>
      </div>
    </div>`;
}

// ─── PRODUCT MODAL ───────────────────────────────────────────────────────────

function openProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const disc = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  const ratingClass = p.rating >= 4 ? '' : p.rating >= 3 ? 'low' : 'poor';

  document.getElementById('modalContent').innerHTML = `
    <button class="modal-close" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    <div class="modal-img-section">
      <img src="${p.image}"
        onerror="this.src='https://via.placeholder.com/280x280/f1f3f6/878787?text=${encodeURIComponent(p.name.split(' ').slice(0,2).join('+'))}'"
        alt="${p.name}"/>
    </div>
    <div class="modal-info">
      <h2>${p.name}</h2>
      <div class="modal-rating">
        <span class="rating-badge ${ratingClass}">
          ${p.rating} <i class="fa-solid fa-star" style="font-size:10px"></i>
        </span>
        <span class="rating-count">${p.reviews.toLocaleString()} ratings</span>
      </div>
      <div class="modal-price">₹${p.price.toLocaleString()}</div>
      <div style="display:flex;gap:10px;align-items:center;margin-top:4px">
        <span class="modal-original">₹${p.originalPrice.toLocaleString()}</span>
        <span class="modal-discount">${disc}% off</span>
      </div>
      <p class="modal-desc">${p.description}</p>
      <div style="font-size:13px;color:#388e3c;margin-bottom:8px">
        <i class="fa-solid fa-truck-fast"></i> Free Delivery by Tomorrow
      </div>
      <div style="font-size:13px;color:#388e3c;margin-bottom:16px">
        <i class="fa-solid fa-rotate-left"></i> 10 Days Return Policy
      </div>
      <div class="modal-actions">
        <button class="btn-add-cart" onclick="addToCart(${p.id}); closeModal()">
          <i class="fa-solid fa-cart-plus"></i> Add to Cart
        </button>
        <button class="btn-buy-now" onclick="buyNow(${p.id})">Buy Now</button>
      </div>
    </div>`;

  document.getElementById('productModal').classList.add('open');
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('productModal') || e.target.closest('.modal-close')) {
    document.getElementById('productModal').classList.remove('open');
  }
}

// ─── CART ────────────────────────────────────────────────────────────────────

function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`"${p.name.split(' ').slice(0, 4).join(' ')}..." added to cart`);
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else {
    saveCart();
    updateCartUI();
    renderCartItems();
  }
}

function saveCart() {
  localStorage.setItem('fk_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((s, x) => s + x.qty, 0);
  document.getElementById('cartCount').textContent = total;
  document.getElementById('cartItemCount').textContent = total;
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  renderCartItems();
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-cart-shopping"></i>
        <p>Your cart is empty</p>
        <small>Add items to get started</small>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  let total = 0;
  container.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    if (!p) return '';
    const subtotal = p.price * item.qty;
    total += subtotal;
    return `
      <div class="cart-item">
        <img src="${p.image}"
          onerror="this.src='https://via.placeholder.com/70x70/f1f3f6/878787?text=Item'"
          alt="${p.name}"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name.split(' ').slice(0, 5).join(' ')}...</div>
          <div class="cart-item-price">₹${subtotal.toLocaleString()}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${p.id})">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>`;
  }).join('');

  document.getElementById('cartTotal').textContent = `₹${total.toLocaleString()}`;
  footer.style.display = 'block';
}

function placeOrder() {
  if (!currentUser) {
    closeCart();
    toggleLoginModal();
    showToast('Please login to place an order');
    return;
  }
  cart = [];
  saveCart();
  updateCartUI();
  closeCart();
  showToast('Order placed successfully! 🎉');
}

function buyNow(id) {
  addToCart(id);
  closeModal();
  openCart();
}

// ─── WISHLIST ────────────────────────────────────────────────────────────────

function toggleWishlist(id, btn) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(x => x !== id);
    btn.classList.remove('active');
    btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    btn.classList.add('active');
    btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    showToast('Added to wishlist ❤️');
  }
  localStorage.setItem('fk_wishlist', JSON.stringify(wishlist));
}

// ─── SEARCH ──────────────────────────────────────────────────────────────────

function handleSearch() {
  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  if (!q) {
    filteredProducts = [...products];
    document.getElementById('productsTitle').textContent = 'All Products';
  } else {
    filteredProducts = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
    document.getElementById('productsTitle').textContent =
      `Results for "${q}" (${filteredProducts.length})`;
  }
  renderProducts(filteredProducts);
}

// ─── FILTER ──────────────────────────────────────────────────────────────────

function filterCategory(cat) {
  if (cat === 'all') {
    filteredProducts = [...products];
    document.getElementById('productsTitle').textContent = 'All Products';
  } else {
    filteredProducts = products.filter(p => p.category === cat);
    document.getElementById('productsTitle').textContent =
      cat.charAt(0).toUpperCase() + cat.slice(1) + ` (${filteredProducts.length})`;
  }
  document.getElementById('searchInput').value = '';
  renderProducts(filteredProducts);
  window.scrollTo({ top: 400, behavior: 'smooth' });
}

// ─── SORT ────────────────────────────────────────────────────────────────────

function sortProducts() {
  const val = document.getElementById('sortSelect').value;
  let sorted = [...filteredProducts];
  if (val === 'price-low') sorted.sort((a, b) => a.price - b.price);
  else if (val === 'price-high') sorted.sort((a, b) => b.price - a.price);
  else if (val === 'rating') sorted.sort((a, b) => b.rating - a.rating);
  renderProducts(sorted);
}

// ─── LOGIN ───────────────────────────────────────────────────────────────────

function toggleLoginModal() {
  document.getElementById('loginModal').classList.toggle('open');
}

function closeLoginModal(e) {
  if (e && e.target === document.getElementById('loginModal')) {
    document.getElementById('loginModal').classList.remove('open');
  }
}

function doLogin() {
  const phone = document.getElementById('loginPhone').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  if (!phone || !pass) { showToast('Please enter credentials'); return; }
  currentUser = phone.split('@')[0] || phone;
  localStorage.setItem('fk_user', currentUser);
  document.getElementById('navUserLabel').textContent = currentUser;
  document.getElementById('loginModal').classList.remove('open');
  showToast(`Welcome back, ${currentUser}! 👋`);
}

function guestLogin() {
  currentUser = 'Guest';
  localStorage.setItem('fk_user', currentUser);
  document.getElementById('navUserLabel').textContent = 'Guest';
  document.getElementById('loginModal').classList.remove('open');
  showToast('Continuing as Guest');
}

// ─── TOAST ───────────────────────────────────────────────────────────────────

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}
