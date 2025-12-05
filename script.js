// ====== DATA (dummy products & slides) ======
const PRODUCTS = [
  {
    id: 1,
    name: 'Hydrating Face Serum',
    brand: 'CeraVe',
    category: 'Skin Care',
    price: 1299,
    originalPrice: 1599,
    rating: 4.5,
    image: './assets/products/product1.jpg',
  },
  {
    id: 2,
    name: 'Vitamin C Brightening Serum',
    brand: 'The Ordinary',
    category: 'Skin Care',
    price: 1599,
    originalPrice: 1899,
    rating: 4.7,
    image: './assets/products/product1.jpg',
  },
  {
    id: 3,
    name: 'Matte Liquid Lipstick',
    brand: 'Huda Beauty',
    category: 'Makeup',
    price: 999,
    originalPrice: 1299,
    rating: 4.3,
    image: 'https://via.placeholder.com/400x400.png?text=Lipstick',
  },
  {
    id: 4,
    name: 'Long Wear Foundation',
    brand: 'Maybelline',
    category: 'Makeup',
    price: 1399,
    originalPrice: 1599,
    rating: 4.2,
    image: 'https://via.placeholder.com/400x400.png?text=Foundation',
  },
  {
    id: 5,
    name: 'Anti-Hairfall Shampoo',
    brand: 'TRESemmé',
    category: 'Hair Care',
    price: 799,
    originalPrice: 999,
    rating: 4.1,
    image: 'https://via.placeholder.com/400x400.png?text=Shampoo',
  },
  {
    id: 6,
    name: 'Argan Hair Oil',
    brand: 'OGX',
    category: 'Hair Care',
    price: 1199,
    originalPrice: 1399,
    rating: 4.4,
    image: 'https://via.placeholder.com/400x400.png?text=Hair+Oil',
  },
  {
    id: 7,
    name: 'Shea Body Lotion',
    brand: 'Nivea',
    category: 'Body Care',
    price: 699,
    originalPrice: 899,
    rating: 4.2,
    image: 'https://via.placeholder.com/400x400.png?text=Body+Lotion',
  },
  {
    id: 8,
    name: 'Whitening Body Scrub',
    brand: 'Body Shop',
    category: 'Body Care',
    price: 1499,
    originalPrice: 1699,
    rating: 4.6,
    image: 'https://via.placeholder.com/400x400.png?text=Body+Scrub',
  },
];

const SLIDES = [
  {
    title: 'Winter Sale up to 40% Off',
    text: 'Moisturizers, serums and lip balms to protect your skin all winter.',
    cta: 'Shop Winter Deals',
    cssClass: 'slide--1',
  },
  {
    title: 'Top Makeup Picks',
    text: 'Long-wear foundations, lipsticks and eye palettes from top brands.',
    cta: 'Explore Makeup',
    cssClass: 'slide--2',
  },
  {
    title: 'Hair Care Essentials',
    text: 'Shampoos, oils and masks to keep your hair strong and shiny.',
    cta: 'See Hair Care',
    cssClass: 'slide--3',
  },
];

// ====== STATE ======
let cart = [];
let wishlist = new Set();
let currentSlide = 0;
let sliderInterval = null;

// ====== DOM HELPERS ======
const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => document.querySelectorAll(selector);

// ====== INIT ======
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  renderProducts(PRODUCTS);
  updateResultsCount(PRODUCTS.length);
  setupHeader();
  setupCategories();
  setupSearch();
  setupCartDrawer();
});

// ====== HEADER / NAV ======
function setupHeader() {
  const mobileToggle = qs('.mobile-menu-toggle');
  const nav = qs('#main-nav');
  const navOverlay = qs('#nav-overlay');

  mobileToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    navOverlay.classList.toggle('open');
  });

  navOverlay.addEventListener('click', () => {
    nav.classList.remove('open');
    navOverlay.classList.remove('open');
  });
}

// ====== SLIDER ======
function initSlider() {
  const slider = qs('#hero-slider');
  const dotsContainer = qs('#slider-dots');

  slider.innerHTML = SLIDES.map(
    (slide, index) => `
      <div class="slide ${slide.cssClass}" data-index="${index}">
        <h2 class="slide-title">${slide.title}</h2>
        <p class="slide-text">${slide.text}</p>
        <div class="slide-cta">
          <button class="btn-primary">${slide.cta}</button>
        </div>
      </div>
    `
  ).join('');

  dotsContainer.innerHTML = SLIDES.map(
    (_, index) =>
      `<button class="dot ${index === 0 ? 'active' : ''}" data-index="${index}"></button>`
  ).join('');

  qs('#slider-prev').addEventListener('click', () => goToSlide(currentSlide - 1));
  qs('#slider-next').addEventListener('click', () => goToSlide(currentSlide + 1));

  dotsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('dot')) {
      const index = Number(e.target.dataset.index);
      goToSlide(index);
    }
  });

  startAutoSlide();
}

function goToSlide(index) {
  const slider = qs('#hero-slider');
  const total = SLIDES.length;

  if (index < 0) index = total - 1;
  if (index >= total) index = 0;

  currentSlide = index;
  const offset = -index * 100;
  slider.style.transform = `translateX(${offset}%)`;

  qsa('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function startAutoSlide() {
  clearInterval(sliderInterval);
  sliderInterval = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 5000);
}

// ====== PRODUCTS RENDERING ======
function renderProducts(products) {
  const grid = qs('#product-grid');
  grid.innerHTML = '';

  products.forEach((p) => {
    const discount =
      p.originalPrice && p.originalPrice > p.price
        ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
        : 0;

    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${discount > 0 ? `<span class="product-badge">-${discount}%</span>` : ''}
        <button class="product-wishlist-btn ${
          wishlist.has(p.id) ? 'active' : ''
        }" data-id="${p.id}" aria-label="Add to wishlist">♡</button>
      </div>
      <div class="product-body">
        <p class="product-brand">${p.brand}</p>
        <h3 class="product-title">${p.name}</h3>
        <div class="product-rating">★ ${p.rating.toFixed(1)}</div>
        <div class="product-price">
          <span class="product-price-current">৳${p.price}</span>
          ${
            p.originalPrice
              ? `<span class="product-price-original">৳${p.originalPrice}</span>`
              : ''
          }
        </div>
        <button class="add-to-cart-btn" data-id="${p.id}">
          Add to Cart
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  attachProductHandlers();
}

function attachProductHandlers() {
  // Wishlist
  qsa('.product-wishlist-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = Number(btn.dataset.id);
      toggleWishlist(id);
    });
  });

  // Add to cart
  qsa('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = Number(btn.dataset.id);
      addToCart(id);
    });
  });

  // Card click -> just toast for now
  qsa('.product-card').forEach((card) => {
    card.addEventListener('click', () => {
      showToast('Product details page not implemented in this demo.');
    });
  });
}

// ====== WISHLIST ======
function toggleWishlist(productId) {
  if (wishlist.has(productId)) {
    wishlist.delete(productId);
    showToast('Removed from wishlist');
  } else {
    wishlist.add(productId);
    showToast('Added to wishlist');
  }

  // Update UI
  qsa('.product-wishlist-btn').forEach((btn) => {
    if (Number(btn.dataset.id) === productId) {
      btn.classList.toggle('active', wishlist.has(productId));
    }
  });

  qs('#wishlist-count').textContent = wishlist.size;
}

// ====== CART LOGIC ======
function setupCartDrawer() {
  const cartBtn = qs('#cart-btn');
  const cartDrawer = qs('#cart-drawer');
  const cartOverlay = qs('#cart-overlay');
  const cartCloseBtn = qs('#cart-close-btn');

  cartBtn.addEventListener('click', () => {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
  });

  cartCloseBtn.addEventListener('click', closeCartDrawer);
  cartOverlay.addEventListener('click', closeCartDrawer);
}

function closeCartDrawer() {
  qs('#cart-drawer').classList.remove('open');
  qs('#cart-overlay').classList.remove('open');
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  showToast('Added to cart');
  updateCartCount();
  renderCart();
}

function updateCartCount() {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  qs('#cart-count').textContent = total;
}

function renderCart() {
  const container = qs('#cart-items');
  if (cart.length === 0) {
    container.innerHTML = `<p style="font-size:0.9rem;color:#757575;">Your cart is empty.</p>`;
    updateCartTotals();
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <p class="cart-item-title">${item.name}</p>
        <p class="cart-item-meta">${item.brand}</p>
        <div class="cart-item-actions">
          <button class="qty-btn" data-action="minus">-</button>
          <span class="cart-item-qty">${item.qty}</span>
          <button class="qty-btn" data-action="plus">+</button>
        </div>
        <button class="cart-item-remove" data-action="remove">Remove</button>
      </div>
      <div class="cart-item-price">৳${item.price * item.qty}</div>
    </div>
  `
    )
    .join('');

  // Attach events
  qsa('.cart-item').forEach((row) => {
    row.addEventListener('click', (e) => {
      const id = Number(row.dataset.id);
      const action = e.target.dataset.action;
      if (!action) return;

      if (action === 'plus') changeCartQty(id, 1);
      if (action === 'minus') changeCartQty(id, -1);
      if (action === 'remove') removeFromCart(id);
    });
  });

  updateCartTotals();
}

function changeCartQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  updateCartCount();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  updateCartCount();
  renderCart();
}

function updateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal >= 1500 || subtotal === 0 ? 0 : 80;
  const total = subtotal + delivery;

  qs('#cart-subtotal').textContent = `৳${subtotal}`;
  qs('#cart-delivery').textContent = delivery === 0 ? 'FREE' : `৳${delivery}`;
  qs('#cart-total').textContent = `৳${total}`;
}

// ====== CATEGORIES FILTER ======
function setupCategories() {
  qsa('.category-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      const filtered = PRODUCTS.filter((p) => p.category === category);
      renderProducts(filtered);
      updateResultsCount(filtered.length, category);
      document.getElementById('products-section').scrollIntoView({
        behavior: 'smooth',
      });
    });
  });
}

// ====== SEARCH ======
function setupSearch() {
  const input = qs('#search-input');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    let filtered = PRODUCTS;

    if (q) {
      filtered = PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    renderProducts(filtered);
    updateResultsCount(filtered.length, q ? `Search: "${q}"` : undefined);
  });
}

function updateResultsCount(count, label) {
  const el = qs('#results-count');
  if (!el) return;

  if (label) {
    el.textContent = `${count} products • ${label}`;
  } else {
    el.textContent = `${count} products`;
  }
}

// ====== TOAST / NOTIFICATION ======
let toastTimeout;
function showToast(message) {
  const toast = qs('#toast');
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}
