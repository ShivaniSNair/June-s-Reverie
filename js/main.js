// ===== Product Data =====
const products = [
  {
    id: 1,
    name: "Sleepy Bunny Amigurumi",
    category: "amigurumi",
    price: 35.00,
    originalPrice: null,
    description: "An adorable sleepy bunny crocheted with ultra-soft cotton yarn. Perfect for cuddling or as a nursery decoration.",
    badge: "popular",
    emoji: "&#128048;"
  },
  {
    id: 2,
    name: "Pastel Granny Square Blanket",
    category: "home",
    price: 85.00,
    originalPrice: 95.00,
    description: "A cozy blanket made from pastel granny squares, perfect for adding a touch of warmth and color to any room.",
    badge: "new",
    emoji: "&#129684;"
  },
  {
    id: 3,
    name: "Flower Market Tote Bag",
    category: "accessories",
    price: 42.00,
    originalPrice: null,
    description: "A charming crochet tote bag adorned with 3D flowers. Sturdy enough for daily use and cute enough to turn heads.",
    badge: null,
    emoji: "&#127801;"
  },
  {
    id: 4,
    name: "Cozy Cable Knit Beanie",
    category: "wearables",
    price: 28.00,
    originalPrice: null,
    description: "A warm and stylish beanie with beautiful cable knit texture. Available in multiple soft pastel colors.",
    badge: "popular",
    emoji: "&#129525;"
  },
  {
    id: 5,
    name: "Strawberry Keychain",
    category: "accessories",
    price: 12.00,
    originalPrice: null,
    description: "A tiny adorable strawberry keychain that adds a pop of color to your keys, bag, or backpack.",
    badge: null,
    emoji: "&#127827;"
  },
  {
    id: 6,
    name: "Dancing Daisy Plushie",
    category: "amigurumi",
    price: 25.00,
    originalPrice: null,
    description: "A cheerful daisy plushie with floppy petals and a sweet smile. Made with love to brighten your day.",
    badge: "new",
    emoji: "&#127803;"
  },
  {
    id: 7,
    name: "Lavender Dream Cardigan",
    category: "wearables",
    price: 68.00,
    originalPrice: 78.00,
    description: "A dreamy lavender cardigan with delicate button details. Perfect for layering on cool evenings.",
    badge: "limited",
    emoji: "&#129506;"
  },
  {
    id: 8,
    name: "Rainbow Heart Pillow",
    category: "home",
    price: 38.00,
    originalPrice: null,
    description: "A heart-shaped pillow with rainbow stripes. A perfect gift for someone special or a treat for yourself.",
    badge: null,
    emoji: "&#10084;"
  },
  {
    id: 9,
    name: "Christmas Ornament Set",
    category: "seasonal",
    price: 32.00,
    originalPrice: null,
    description: "A set of 6 handmade crochet ornaments in festive colors. Each one unique and full of holiday cheer.",
    badge: "limited",
    emoji: "&#127885;"
  },
  {
    id: 10,
    name: "Tiny Teddy Bear",
    category: "amigurumi",
    price: 30.00,
    originalPrice: null,
    description: "A pocket-sized teddy bear that's perfect for little hands. Crocheted with baby-safe materials.",
    badge: "popular",
    emoji: "&#128059;"
  },
  {
    id: 11,
    name: "Boho Wall Hanging",
    category: "home",
    price: 55.00,
    originalPrice: null,
    description: "A stunning macrame-inspired wall hanging that adds bohemian charm to any space. Ready to hang.",
    badge: null,
    emoji: "&#127796;"
  },
  {
    id: 12,
    name: "Spring Tulip Bouquet",
    category: "seasonal",
    price: 45.00,
    originalPrice: 52.00,
    description: "A forever bouquet of crocheted tulips in spring colors. No water needed, always beautiful.",
    badge: "new",
    emoji: "&#127799;"
  }
];

// ===== Cart State =====
let cart = [];

// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('nav-links');
const hamburger = document.getElementById('hamburger');
const productsGrid = document.getElementById('products-grid');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItems = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const cartFooter = document.getElementById('cart-footer');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const modalOverlay = document.getElementById('modal-overlay');
const productModal = document.getElementById('product-modal');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalDescription = document.getElementById('modal-description');
const modalAddCart = document.getElementById('modal-add-cart');
const orderForm = document.getElementById('order-form');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const filterBtns = document.querySelectorAll('.filter-btn');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  setupEventListeners();
  setupScrollAnimations();
});

// ===== Render Products =====
function renderProducts() {
  productsGrid.innerHTML = products.map(product => `
    <div class="product-card" data-category="${product.category}" data-id="${product.id}">
      <div class="product-image">
        <div class="product-image-placeholder">
          <span style="font-size: 3rem;">${product.emoji}</span>
          <span>Product Photo</span>
        </div>
        ${product.badge ? `<span class="product-badge badge-${product.badge}">${product.badge}</span>` : ''}
        <button class="product-wishlist" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <div class="product-price">
            $${product.price.toFixed(2)}
            ${product.originalPrice ? `<span class="original">$${product.originalPrice.toFixed(2)}</span>` : ''}
          </div>
          <button class="add-to-cart" data-id="${product.id}" aria-label="Add to cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== Setup Event Listeners =====
function setupEventListeners() {
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Category filter
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProducts(btn.dataset.category);
    });
  });

  // Product card click (open modal)
  productsGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    const addBtn = e.target.closest('.add-to-cart');

    if (addBtn) {
      e.stopPropagation();
      addToCart(parseInt(addBtn.dataset.id));
      return;
    }

    if (card) {
      openModal(parseInt(card.dataset.id));
    }
  });

  // Cart toggle
  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // Modal
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Add to cart from modal
  modalAddCart.addEventListener('click', () => {
    const id = parseInt(modalAddCart.dataset.id);
    addToCart(id);
    closeModal();
  });

  // Checkout
  checkoutBtn.addEventListener('click', checkout);

  // Order form
  orderForm.addEventListener('submit', handleOrderSubmit);

  // Cart item quantity and remove
  cartItems.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('.qty-btn');
    const removeBtn = e.target.closest('.cart-item-remove');

    if (qtyBtn) {
      const id = parseInt(qtyBtn.closest('.cart-item').dataset.id);
      const delta = qtyBtn.dataset.action === 'increment' ? 1 : -1;
      updateQuantity(id, delta);
    }

    if (removeBtn) {
      const id = parseInt(removeBtn.closest('.cart-item').dataset.id);
      removeFromCart(id);
    }
  });
}

// ===== Filter Products =====
function filterProducts(category) {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    if (category === 'all' || card.dataset.category === category) {
      card.classList.remove('hidden');
      card.style.animation = 'fadeInUp 0.4s ease forwards';
    } else {
      card.classList.add('hidden');
    }
  });
}

// ===== Product Modal =====
function openModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalPrice.textContent = `$${product.price.toFixed(2)}`;
  modalDescription.textContent = product.description;
  modalImage.innerHTML = `<span style="font-size: 4rem;">${product.emoji}</span>`;
  modalAddCart.dataset.id = product.id;

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ===== Cart Functions =====
function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
}

function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  updateCart();
}

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  cartCount.textContent = totalItems;
  cartCount.classList.toggle('visible', totalItems > 0);

  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartFooter.style.display = 'none';
    cartItems.innerHTML = '';
    cartItems.appendChild(cartEmpty);
  } else {
    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';
    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-image">
          <span style="font-size: 1.5rem;">${item.emoji}</span>
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" data-action="decrement">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" data-action="increment">+</button>
          </div>
        </div>
        <button class="cart-item-remove" aria-label="Remove item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
    `).join('');
  }
}

// ===== Checkout via Instagram =====
function checkout() {
  const items = cart.map(item => `${item.quantity}x ${item.name}`).join(', ');
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const message = encodeURIComponent(`Hi! I'd like to order:\n${items}\n\nTotal: $${total.toFixed(2)}\n\nPlease let me know about payment and shipping! 🧶`);
  
  window.open(`https://instagram.com/and_what_knot`, '_blank');
  showToast('Redirecting to Instagram to complete your order!');
  cart = [];
  updateCart();
  closeCart();
}

// ===== Order Form =====
function handleOrderSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(orderForm);
  const name = formData.get('name');
  const email = formData.get('email');
  const instagram = formData.get('instagram');
  const type = formData.get('type');
  const details = formData.get('details');

  showToast(`Thank you ${name}! Your custom order request has been sent! ✨`);
  orderForm.reset();
}

// ===== Toast Notification =====
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add('active');
  
  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
}

// ===== Scroll Animations =====
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.product-card, .testimonial-card, .contact-card, .about-content, .order-content').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
  });
}

// ===== Escape key to close modals =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeCart();
  }
});
