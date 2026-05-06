// ─── PRODUCT DATA ─────────────────────────────────────────────────────────────
// 📌 HOW TO ADD REAL asset/images:
//    1. Put your image file in the SAME folder as index.html
//    2. Set  image: 'your-file.jpg'  on any product below
//    3. If no image is set, the emoji fallback is shown automatically
// ──────────────────────────────────────────────────────────────────────────────
const products = [
  {
    id: 1, name: 'Square Neck Biker Romper', brand: 'HYDROLIX',
    price: 128, category: 'rompers', emoji: '🩱', tag: 'new',
    // ✅ Real image — file must be in the SAME folder as index.html
    image: 'asset/images/romper.jpg',
    colors: [
      { name: 'Chalk',    hex: '#A8AAC2' },
      { name: 'Onyx',     hex: '#1A1A1A' },
      { name: 'Camel',    hex: '#6a370d' },
    ]
  },
  {
    id: 2, name: 'Corset Romper', brand: 'HYDROLIX',
    price: 329, category: 'rompers', emoji: '👗', tag: 'best',
    image: 'asset/images/corset-romper.jpg',   
    colors: [
      { name: 'Slate',    hex: '#5B6378' },
      { name: 'Chalk',    hex: '#16513D' },
      { name: 'Onyx',     hex: '#1A1A1A' },
    ]
  },
  {
    id: 3, name: 'Perforated Training Jacket', brand: 'HYDROLIX',
    price: 148, category: 'outerwear', emoji: '🧥', tag: '',
    image: 'asset/images/perforated-training-jacket.jpg',
    colors: [
      { name: 'Onyx',     hex: '#1A1A1A' },
      { name: 'Slate',    hex: '#ffffff' },
      { name: 'Chalk',    hex: '#450F1D' },
    ]
  },
  {
    id: 4, name: 'Scoop Tank', brand: 'HEATHER JERSEY',
    price: 58, category: 'tops', emoji: '👕', tag: '',
    image: 'asset/images/scoop-tank.jpg',
    colors: [
      { name: 'Chalk',    hex: '#F0EDE8' },
      { name: 'Biscuit',  hex: '#F2D6E5' },
      { name: 'Slate',    hex: '#5B6378' },
    ]
  },
  {
    id: 5, name: 'Cropped Half-Zip Jacket', brand: 'HEATHER JERSEY',
    price: 96, category: 'outerwear', emoji: '🫧', tag: 'sale',
    oldPrice: 128,
    image: 'asset/images/cropped half-zip-jacket.jpg',
    colors: [
      { name: 'Chalk',    hex: '#F0EDE8' },
      { name: 'Camel',    hex: '#C9956B' },
      { name: 'Moss',     hex: '#545553' },
    ]
  },
  {
    id: 6, name: 'Ribbed Biker Short', brand: 'HYDROLIX',
    price: 68, category: 'bottoms', emoji: '🩳', tag: 'new',
    image: 'asset/images/ribbed-biker-short.jpg',
    colors: [
      { name: 'Onyx',     hex: '#1A1A1A' },
      { name: 'Slate',    hex: '#5B6378' },
      { name: 'Blush',    hex: '#564645' },
    ]
  },
  {
    id: 7, name: 'Wide Leg Lounge Pant', brand: 'HEATHER JERSEY',
    price: 88, category: 'bottoms', emoji: '👖', tag: '',
    image: 'asset/images/wide leg-lounge-pant.jpg',
    colors: [
      { name: 'Chalk',    hex: '#F0EDE8' },
      { name: 'Navy',     hex: '#2C3E6B' },
      { name: 'Onyx',     hex: '#1A1A1A' },
    ]
  },
  {
    id: 8, name: 'Scallop Sports Bra', brand: 'HYDROLIX',
    price: 72, category: 'bras', emoji: '🌸', tag: 'best',
    image: 'asset/images/scallop-sports-bra.jpg',
    colors: [
      { name: 'Blush',    hex: '#E8C4B0' },
      { name: 'Chalk',    hex: '#F0EDE8' },
      { name: 'Onyx',     hex: '#1A1A1A' },
      { name: 'Slate',    hex: '#5B6378' },
    ]
  },
  {
    id: 9, name: 'High-Rise Legging', brand: 'HYDROLIX',
    price: 98, category: 'leggings', emoji: '🦵', tag: 'best',
    image: 'asset/images/high-rise-legging.jpg',
    colors: [
      { name: 'Onyx',     hex: '#1A1A1A' },
      { name: 'Slate',    hex: '#49342D' },
      { name: 'Camel',    hex: '#8E7B68' },
    ]
  },
  {
    id: 10, name: 'Fleece Sweatsuit Set', brand: 'COZY EDIT',
    price: 148, category: 'sweatsuits', emoji: '🌫️', tag: 'new',
    image: 'asset/images/fleece-sweatsuit-set.jpg',
    colors: [
      { name: 'Oat',      hex: '#741825' },
      { name: 'Slate',    hex: '#5B6378' },
      { name: 'Onyx',     hex: '#1A1A1A' },
    ]
  },
  {
    id: 11, name: 'Longline Sports Bra', brand: 'HYDROLIX',
    price: 64, category: 'bras', emoji: '💙', tag: 'sale',
    oldPrice: 82,
    image: 'asset/images/longline-sports-bra.jpg',
    colors: [
      { name: 'Navy',     hex: '#515C56' },
      { name: 'Blush',    hex: '#E8C4B0' },
    ]
  },
  {
    id: 12, name: 'Oversized Crew Sweatshirt', brand: 'COZY EDIT',
    price: 96, category: 'sweatsuits', emoji: '🤍', tag: '',
    image: 'asset/images/oversized-crew-sweatshirt.jpg',
    colors: [
      { name: 'Chalk',    hex: '#D7CCBC' },
      { name: 'Camel',    hex: '#a4744c' },
      { name: 'Onyx',     hex: '#1A1A1A' },
    ]
  },
];

// ─── STATE ────────────────────────────────────────────────────────────────────
let cart = [];
let selectedCategory = 'all';
let maxPrice = 500;
let sortOrder = 'default';
let searchQuery = '';
let selectedColors = {}; // productId -> colorIndex
let toastTimer = null;

// Track selected color per product
products.forEach(p => { selectedColors[p.id] = 0; });

// ─── HERO SLIDER ──────────────────────────────────────────────────────────────
let heroIndex = 0;
const heroSlides = document.getElementById('hero-slides');
const heroDots   = document.querySelectorAll('.hero-dot');
const totalSlides = heroSlides ? heroSlides.children.length : 0;

function goToSlide(n) {
  heroIndex = (n + totalSlides) % totalSlides;
  heroSlides.style.transform = `translateX(-${heroIndex * 100}%)`;
  heroDots.forEach((d, i) => d.classList.toggle('active', i === heroIndex));
}
function nextSlide() { goToSlide(heroIndex + 1); }
function prevSlide() { goToSlide(heroIndex - 1); }

let heroInterval = setInterval(nextSlide, 5000);
if (heroSlides) {
  heroSlides.parentElement.addEventListener('mouseenter', () => clearInterval(heroInterval));
  heroSlides.parentElement.addEventListener('mouseleave', () => {
    heroInterval = setInterval(nextSlide, 5000);
  });
}

// ─── SCROLL STRIP ARROWS ──────────────────────────────────────────────────────
function scrollStrip(dir) {
  const strip = document.getElementById('new-arrivals-strip');
  if (strip) strip.scrollBy({ left: dir * 280, behavior: 'smooth' });
}

// ─── RENDER NEW ARRIVALS ──────────────────────────────────────────────────────
function renderNewArrivals() {
  const strip = document.getElementById('new-arrivals-strip');
  if (!strip) return;
  const newItems = products.filter(p => p.tag === 'new').slice(0, 6);
  strip.innerHTML = newItems.map(p => buildProductCardHTML(p, false)).join('');
}

// ─── FILTER & RENDER MAIN GRID ────────────────────────────────────────────────
function applyFilters() {
  searchQuery = document.getElementById('search-input')?.value.toLowerCase().trim() || '';
  maxPrice    = parseFloat(document.getElementById('price-range')?.value || 500);
  sortOrder   = document.getElementById('sort-select')?.value || 'default';
  document.getElementById('price-label').textContent = maxPrice;

  let filtered = products.filter(p => {
    const matchCat    = selectedCategory === 'all' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery) ||
                        p.brand.toLowerCase().includes(searchQuery);
    const matchPrice  = p.price <= maxPrice;
    return matchCat && matchSearch && matchPrice;
  });

  if (sortOrder === 'price-asc')  filtered.sort((a, b) => a.price - b.price);
  if (sortOrder === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (sortOrder === 'name')       filtered.sort((a, b) => a.name.localeCompare(b.name));

  renderGrid(filtered);
  document.getElementById('result-count').textContent =
    `${filtered.length} style${filtered.length !== 1 ? 's' : ''}`;
}

function renderGrid(list) {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  if (!list.length) {
    grid.innerHTML = `<div class="no-results">
      <div class="no-results-icon">🔍</div>
      <p class="no-results-text">No styles found</p>
      <p style="font-size:11px;color:var(--text-light);margin-top:8px;letter-spacing:1px">Try adjusting your filters</p>
    </div>`;
    return;
  }
  grid.innerHTML = list.map(p => buildProductCardHTML(p, true)).join('');
}

// ─── BUILD PRODUCT CARD HTML ──────────────────────────────────────────────────
// 🖼️ If  p.image  is set  → shows a real <img> tag
// 🔤 If  p.image  is NOT set → falls back to the emoji placeholder
// ──────────────────────────────────────────────────────────────────────────────
function buildProductCardHTML(p, isGrid) {
  const ci = selectedColors[p.id] || 0;

  const tagHTML = p.tag
    ? `<span class="product-badge badge-${p.tag}">${p.tag === 'best' ? 'Best Seller' : p.tag === 'new' ? 'New' : 'Sale'}</span>`
    : '';

  const swatchHTML = p.colors.map((c, i) =>
    `<div class="swatch ${i === ci ? 'active' : ''}"
          style="background:${c.hex};border-color:${i === ci ? 'var(--text)' : 'transparent'}"
          title="${c.name}"
          onclick="event.stopPropagation();selectColor(${p.id},${i},this)"></div>`
  ).join('');

  const priceHTML = p.oldPrice
    ? `$${p.price} <span class="old-price">$${p.oldPrice}</span>`
    : `$${p.price}`;

  const cardClass = isGrid ? 'product-card grid-card' : 'product-card';

  // 🖼️ Image vs emoji display
  const mediaHTML = p.image
    ? `<img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
    : '';
  const emojiStyle = p.image ? 'display:none' : '';

  return `
  <div class="${cardClass}" data-id="${p.id}">
    <div class="product-img-box">
      ${mediaHTML}
      <span class="product-emoji" style="${emojiStyle}">${p.emoji}</span>
      ${tagHTML}
      <button class="quick-add" onclick="addToCart(${p.id})">Quick Add</button>
    </div>
    <div class="product-info">
      <p class="product-brand">${p.brand}</p>
      <p class="product-name">${p.name}</p>
      <p class="product-price">${priceHTML}</p>
      <div class="color-swatches">${swatchHTML}</div>
    </div>
  </div>`;
}

// ─── COLOR SWATCH SELECTION ───────────────────────────────────────────────────
function selectColor(productId, colorIndex, el) {
  selectedColors[productId] = colorIndex;
  const card = el.closest('.product-card');
  card.querySelectorAll('.swatch').forEach((s, i) => {
    s.classList.toggle('active', i === colorIndex);
    s.style.borderColor = i === colorIndex ? 'var(--text)' : 'transparent';
  });
}

// ─── CATEGORY FILTER PILLS ────────────────────────────────────────────────────
function selectCategory(el) {
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  selectedCategory = el.dataset.cat;
  applyFilters();
}

// ─── CART LOGIC ───────────────────────────────────────────────────────────────
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const colorIdx  = selectedColors[id] || 0;
  const colorName = product.colors[colorIdx]?.name || '';
  const key = `${id}-${colorIdx}`;
  const existing = cart.find(c => c.key === key);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, key, colorName, colorIdx, qty: 1 });
  }
  updateCartUI();
  showToast(`${product.emoji} Added to bag`);
}

function removeFromCart(key) {
  cart = cart.filter(c => c.key !== key);
  updateCartUI();
}

function changeQty(key, delta) {
  const item = cart.find(c => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(key);
  else updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);

  const badge = document.getElementById('cart-count');
  badge.textContent = totalItems;
  badge.classList.toggle('hidden', totalItems === 0);

  document.getElementById('cart-total').textContent = `$${totalPrice.toFixed(2)}`;

  const container = document.getElementById('cart-items');
  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty">
      <div class="cart-empty-icon">🛍️</div>
      <p class="cart-empty-text">Your bag is empty</p>
    </div>`;
    return;
  }
  container.innerHTML = cart.map(item => {
    // 🖼️ Show image thumbnail in cart if available, else emoji
    const cartThumb = item.image
      ? `<img src="${item.image}" alt="${item.name}" class="cart-item-img-real" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
      : '';
    const cartEmojiStyle = item.image ? 'display:none' : '';
    return `
    <div class="cart-item">
      <div class="cart-item-img">
        ${cartThumb}
        <span style="${cartEmojiStyle}">${item.emoji}</span>
      </div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-color">Color: ${item.colorName}</p>
        <p class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</p>
        <div class="cart-qty">
          <button class="qty-btn" onclick="changeQty('${item.key}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}',1)">+</button>
          <button class="cart-remove" onclick="removeFromCart('${item.key}')" title="Remove">✕</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// ─── CART OPEN / CLOSE ────────────────────────────────────────────────────────
function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-overlay').classList.add('open');
}
function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}

// ─── CHECKOUT ─────────────────────────────────────────────────────────────────
function checkout() {
  if (!cart.length) return;
  cart = [];
  updateCartUI();
  closeCart();
  showToast('✅ Order placed — thank you!');
}

// ─── SEARCH TOGGLE ────────────────────────────────────────────────────────────
function toggleSearch() {
  const wrap = document.getElementById('search-wrap');
  const isOpen = wrap.classList.toggle('open');
  if (isOpen) document.getElementById('search-input').focus();
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

// ─── PRICE LABEL ─────────────────────────────────────────────────────────────
function updatePriceLabel() {
  const val = document.getElementById('price-range').value;
  document.getElementById('price-label').textContent = val;
  applyFilters();
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
renderNewArrivals();
applyFilters();
updateCartUI();