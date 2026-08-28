/*
========================================================
ARK 7 — MAIN JAVASCRIPT
========================================================
This file contains the WEBSITE BEHAVIOUR.

Think of the project like this:

data.js  -> WHAT the shop contains
app.js   -> WHAT the website DOES
style.css -> HOW the website LOOKS
HTML     -> WHERE the content appears

If you are a beginner, start by editing data.js.
========================================================
*/

const CART_KEY = "ark7_cart";
const WISHLIST_KEY = "ark7_wishlist";

let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
let wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function saveWishlist() {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
}

function formatPrice(value) {
  return "$" + Number(value).toFixed(2);
}

function getProductBySlug(slug) {
  return PRODUCTS.find(product => product.slug === slug);
}

/* =====================================================
   PAGE LINK HELPER
   =====================================================
   index.html is in the main folder. Other pages are in /pages/.
   These functions make navigation work from either location.
   ===================================================== */
function pageLink(page) {
  return window.location.pathname.includes("/pages/") ? page : `pages/${page}`;
}

function homeLink() {
  return window.location.pathname.includes("/pages/") ? "../index.html" : "index.html";
}

/* =====================================================
   SHARED HEADER + FOOTER
   ===================================================== */

function renderSiteChrome() {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");

  if (header) {
    header.innerHTML = `
      <header class="site-nav">
        <div class="container nav-inner">
          <a href="${homeLink()}" class="nav-logo">
            <span class="logo-mark">A</span>
            <span>ARK 7</span>
          </a>

          <nav class="nav-links">
            <a href="${homeLink()}">Home</a>
            <a href="${pageLink("shop.html")}">Shop</a>
          </nav>

          <div class="nav-icons">
            <a href="${pageLink("cart.html")}" class="cart-link" aria-label="Cart">
              <span class="cart-icon">🛍</span>
              <span id="cart-badge" class="cart-badge">0</span>
            </a>
          </div>
        </div>
      </header>
    `;
  }

  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <p>ARK 7 — Faith. Purpose. New Beginnings.</p>
        </div>
      </footer>
    `;
  }
}

/* =====================================================
   HOME PAGE
   ===================================================== */

function renderFeaturedProducts() {
  const container = document.getElementById("featured-products");
  if (!container) return;

  const featured = PRODUCTS.filter(product => product.featured);

  container.innerHTML = featured
    .map(productCard)
    .join("");
}

function renderRhythmBar() {
  const bar = document.getElementById("rhythm-bar");
  if (!bar) return;

  bar.innerHTML = "";

  for (let i = 0; i < 7; i++) {
    const span = document.createElement("span");
    span.style.height = (28 + i * 10) + "%";

    if (i === 6) {
      span.style.background = "var(--accent)";
    }

    bar.appendChild(span);
  }
}

/* =====================================================
   PRODUCT CARD
   ===================================================== */

function productCard(product) {
  const wished = wishlist.includes(product.id);

  return `
    <article class="product-card">

      <a href="${pageLink("product.html")}?slug=${encodeURIComponent(product.slug)}" class="thumb">
        <img src="${product.images[0]}" alt="${product.name}">
        ${product.newArrival ? '<span class="badge-new">New</span>' : ''}
      </a>

      <button
        class="wishlist-btn"
        onclick="toggleWishlist('${product.id}')"
        aria-label="Wishlist"
        aria-pressed="${wished}"
      >
        ${wished ? "♥" : "♡"}
      </button>

      <div class="info">
        <div>
          <a href="${pageLink("product.html")}?slug=${encodeURIComponent(product.slug)}">
            ${product.name}
          </a>
          <p class="colors">
            ${product.colors.map(color => color.name).join(" / ")}
          </p>
        </div>

        <span class="price">${formatPrice(product.price)}</span>
      </div>

    </article>
  `;
}

/* =====================================================
   SHOP PAGE
   ===================================================== */

function initShopPage() {
  const categoryContainer = document.getElementById("category-filters");
  const sortSelect = document.getElementById("sort-select");

  if (!categoryContainer || !sortSelect) return;

  const categories = [...new Set(PRODUCTS.map(product => product.category))];

  categoryContainer.innerHTML = categories.map(category => `
    <label class="filter-option">
      <input
        type="checkbox"
        value="${category}"
        onchange="renderShopResults()"
      >
      ${CATEGORY_LABELS[category]}
    </label>
  `).join("");

  sortSelect.addEventListener("change", renderShopResults);

  renderShopResults();
}

function getSelectedCategories() {
  return [...document.querySelectorAll("#category-filters input:checked")]
    .map(input => input.value);
}

function renderShopResults() {
  const container = document.getElementById("shop-products");
  const count = document.getElementById("result-count");
  const sortSelect = document.getElementById("sort-select");

  if (!container || !count || !sortSelect) return;

  const selectedCategories = getSelectedCategories();

  let products = selectedCategories.length
    ? PRODUCTS.filter(product => selectedCategories.includes(product.category))
    : [...PRODUCTS];

  const sort = sortSelect.value;

  if (sort === "price-asc") {
    products.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    products.sort((a, b) => b.price - a.price);
  } else if (sort === "newest") {
    products.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
  } else {
    products.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  count.textContent = `${products.length} items`;
  container.innerHTML = products.map(productCard).join("");
}

/* =====================================================
   PRODUCT DETAIL PAGE
   ===================================================== */

function renderProductPage() {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const product = getProductBySlug(slug);

  if (!product) {
    container.innerHTML = `
      <section class="section empty-state">
        <h1 class="font-display">Product not found</h1>
        <a href="${pageLink("shop.html")}" class="btn btn-primary">Back to Shop</a>
      </section>
    `;
    return;
  }

  let selectedSize = product.sizes[2];
  let selectedColor = product.colors[0].name;
  let quantity = 1;
  let activeImage = 0;

  function draw() {
    const variant = product.variants.find(
      item => item.size === selectedSize && item.color === selectedColor
    );

    const inStock = variant && variant.stock > 0;

    container.innerHTML = `
      <section class="product-detail section">

        <div>
          <div class="gallery-main">
            <img
              src="${product.images[activeImage]}"
              alt="${product.name}"
            >
          </div>

          <div class="thumb-row">
            ${product.images.map((image, index) => `
              <button
                class="${index === activeImage ? "active" : ""}"
                onclick="window.__selectImage(${index})"
              >
                <img src="${image}" alt="">
              </button>
            `).join("")}
          </div>
        </div>

        <div class="product-info">

          <h1 class="pd-title font-display">${product.name}</h1>
          <p class="pd-price">${formatPrice(product.price)}</p>
          <p class="pd-desc">${product.description}</p>

          <div class="option-block">
            <span class="option-label">
              Color — <span class="text-secondary">${selectedColor}</span>
            </span>

            <div class="swatches">
              ${product.colors.map(color => `
                <button
                  class="swatch ${color.name === selectedColor ? "active" : ""}"
                  onclick="window.__selectColor('${color.name}')"
                  aria-label="${color.name}"
                >
                  <span
                    class="dot"
                    style="background:${color.hex};"
                  ></span>
                </button>
              `).join("")}
            </div>
          </div>

          <div class="option-block">
            <span class="option-label">Size</span>

            <div class="size-options">
              ${product.sizes.map(size => `
                <button
                  class="size-btn ${size === selectedSize ? "active" : ""}"
                  onclick="window.__selectSize('${size}')"
                >
                  ${size}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="qty-add-row">

            <div class="stepper">
              <button onclick="window.__changeQty(-1)">−</button>
              <span>${quantity}</span>
              <button onclick="window.__changeQty(1)">+</button>
            </div>

            <button
              class="btn btn-primary"
              ${inStock ? "" : "disabled"}
              onclick="window.__addProductToCart()"
            >
              ${inStock ? "Add to Cart" : "Out of Stock"}
            </button>

            <button
              class="icon-btn-outline"
              onclick="toggleWishlist('${product.id}')"
            >
              ${wishlist.includes(product.id) ? "♥" : "♡"}
            </button>

          </div>

        </div>

      </section>
    `;

    updateCartBadge();
  }

  window.__selectImage = index => {
    activeImage = index;
    draw();
  };

  window.__selectColor = color => {
    selectedColor = color;
    draw();
  };

  window.__selectSize = size => {
    selectedSize = size;
    draw();
  };

  window.__changeQty = change => {
    quantity = Math.max(1, quantity + change);
    draw();
  };

  window.__addProductToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    alert("Added to cart!");
  };

  draw();
}

/* =====================================================
   CART
   ===================================================== */

function cartLineKey(productId, size, color) {
  return `${productId}__${size}__${color}`;
}

function addToCart(product, size, color, quantity) {
  const key = cartLineKey(product.id, size, color);

  const existing = cart.find(item =>
    cartLineKey(item.productId, item.size, item.color) === key
  );

  const variant = product.variants.find(
    item => item.size === size && item.color === color
  );

  const stock = variant ? variant.stock : 0;

  if (existing) {
    existing.quantity = Math.min(existing.quantity + quantity, stock);
  } else {
    cart.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      price: product.price,
      size,
      color,
      quantity: Math.min(quantity, stock)
    });
  }

  saveCart();
  updateCartBadge();
}

function setCartQuantity(productId, size, color, quantity) {
  const key = cartLineKey(productId, size, color);

  if (quantity <= 0) {
    cart = cart.filter(
      item => cartLineKey(item.productId, item.size, item.color) !== key
    );
  } else {
    const product = PRODUCTS.find(item => item.id === productId);

    const variant = product?.variants.find(
      item => item.size === size && item.color === color
    );

    const maxStock = variant ? variant.stock : quantity;

    cart = cart.map(item =>
      cartLineKey(item.productId, item.size, item.color) === key
        ? { ...item, quantity: Math.min(quantity, maxStock) }
        : item
    );
  }

  saveCart();
  renderCartPage();
  updateCartBadge();
}

function cartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function cartSubtotal() {
  return cart.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );
}

function updateCartBadge() {
  const badge = document.getElementById("cart-badge");

  if (!badge) return;

  const count = cartCount();

  badge.textContent = count;
  badge.style.display = count > 0 ? "flex" : "none";
}

function renderCartPage() {
  const container = document.getElementById("cart-content");

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h1 class="font-display">Your cart is empty</h1>
        <a href="${pageLink("shop.html")}" class="btn btn-primary">Shop Collection</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <h1 class="font-display page-title">Cart</h1>

    <div class="cart-layout">

      <div>
        ${cart.map(item => `
          <div class="cart-line">

            <a href="${pageLink("product.html")}?slug=${encodeURIComponent(item.slug)}" class="cart-thumb">
              <img src="${item.image}" alt="${item.name}">
            </a>

            <div class="cart-body">

              <div class="row-top">
                <div>
                  <a href="${pageLink("product.html")}?slug=${encodeURIComponent(item.slug)}">
                    ${item.name}
                  </a>
                  <p class="meta">${item.color} / ${item.size}</p>
                </div>

                <span>
                  ${formatPrice(item.price * item.quantity)}
                </span>
              </div>

              <div class="row-bottom">

                <div class="stepper">
                  <button onclick="setCartQuantity('${item.productId}','${item.size}','${item.color}',${item.quantity - 1})">−</button>
                  <span>${item.quantity}</span>
                  <button onclick="setCartQuantity('${item.productId}','${item.size}','${item.color}',${item.quantity + 1})">+</button>
                </div>

                <button
                  class="remove-link"
                  onclick="setCartQuantity('${item.productId}','${item.size}','${item.color}',0)"
                >
                  Remove
                </button>

              </div>

            </div>
          </div>
        `).join("")}
      </div>

      <aside class="cart-summary">
        <div class="summary-row">
          <span>Subtotal</span>
          <strong>${formatPrice(cartSubtotal())}</strong>
        </div>

        <p class="notice">
          Checkout is a placeholder for now. Payment can be connected later.
        </p>

        <button class="btn btn-primary btn-block" onclick="alert('Checkout will be connected later.')">
          Checkout
        </button>
      </aside>

    </div>
  `;
}

/* =====================================================
   WISHLIST
   ===================================================== */

function toggleWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter(id => id !== productId);
  } else {
    wishlist.push(productId);
  }

  saveWishlist();

  // Re-render whichever page currently contains product cards.
  renderFeaturedProducts();
  renderShopResults();
  updateCartBadge();
}
