// ============================================
// PRELOADER & INITIAL SETUP
// ============================================

// Preloader
window.addEventListener('load', function () {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }, 1000);
});

// ============================================
// NAVIGATION SYSTEM
// ============================================

// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const navMenu = document.getElementById('nav-menu');

mobileMenuButton.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  mobileMenuButton.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    mobileMenuButton.classList.remove('active');
  });
});

// ============================================
// SCROLL ANIMATIONS & EFFECTS
// ============================================

// Scroll animations
function animateOnScroll() {
  const elements = document.querySelectorAll('.animate-fade-up, .animate-fade-left');

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;
    const delay = element.getAttribute('data-delay') || 0;

    if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
      setTimeout(() => {
        element.style.animationDelay = `${delay}s`;
        element.classList.add('animated');
      }, delay * 1000);
    }
  });
}

// Initialize scroll animations
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
  } else {
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }
});

// ============================================
// PRODUCT DATA
// ============================================

const products = [
  {
    id: 1,
    name: 'Beef Burger Premium',
    category: 'burger',
    price: 55000,
    description: 'Burger daging sapi premium dengan keju, selada segar, tomat, dan saus spesial IBFWorks',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    badge: 'Terlaris',
    stock: 15,
  },
  {
    id: 2,
    name: 'Chicken Burger Crispy',
    category: 'burger',
    price: 42000,
    description: 'Burger ayam crispy dengan selada, mayonaise, dan saus spesial',
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    stock: 20,
  },
  {
    id: 3,
    name: 'Pizza Pepperoni Deluxe',
    category: 'pizza',
    price: 99000,
    description: 'Pizza dengan topping pepperoni, keju mozzarella, saus tomat, dan rempah Italia',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    badge: 'Baru',
    stock: 10,
  },
  {
    id: 4,
    name: 'Pizza Vegetarian Fresh',
    category: 'pizza',
    price: 89000,
    description: 'Pizza dengan topping sayuran segar, jamur, paprika, zaitun, dan keju',
    image: 'https://images.unsplash.com/photo-1595708684082-a173bb3a06c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    stock: 12,
  },
  {
    id: 5,
    name: 'French Fries Crispy',
    category: 'sides',
    price: 25000,
    description: 'Kentang goreng renyah dengan taburan garam laut',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    stock: 30,
  },
  {
    id: 6,
    name: 'Cheese Fries Supreme',
    category: 'sides',
    price: 35000,
    description: 'Kentang goreng dengan saus keju leleh dan taburan parsley',
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    stock: 25,
  },
  {
    id: 7,
    name: 'Cola Original',
    category: 'drinks',
    price: 18000,
    description: 'Minuman soda cola dingin yang menyegarkan',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    stock: 50,
  },
  {
    id: 8,
    name: 'Lemon Tea Fresh',
    category: 'drinks',
    price: 22000,
    description: 'Teh lemon segar dengan es dan sedikit mint',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    stock: 40,
  },
  {
    id: 9,
    name: 'Double Beef Burger',
    category: 'burger',
    price: 75000,
    description: 'Burger dengan dua lapis daging sapi, keju, bacon, dan saus BBQ',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    badge: 'Spesial',
    stock: 8,
  },
  {
    id: 10,
    name: 'Pizza Meat Lovers',
    category: 'pizza',
    price: 115000,
    description: 'Pizza dengan berbagai jenis daging: sosis, pepperoni, ham, dan daging cincang',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    stock: 10,
  },
];

// ============================================
// PRODUCT RENDERING & FILTERING
// ============================================

// Render Products
function renderProducts(category = 'all') {
  const productsGrid = document.getElementById('products-grid');
  productsGrid.innerHTML = '';

  const filteredProducts = category === 'all' ? products : products.filter((product) => product.category === category);

  filteredProducts.forEach((product) => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card animate-fade-up';
    productCard.setAttribute('data-category', product.category);

    productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-content">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">Rp ${product.price.toLocaleString('id-ID')}</div>
                    <button class="add-to-cart" 
                            data-id="${product.id}" 
                            data-name="${product.name}" 
                            data-price="${product.price}"
                            data-image="${product.image}">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;

    productsGrid.appendChild(productCard);
  });

  // Re-attach event listeners to add-to-cart buttons
  document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', addToCart);
  });

  // Re-initialize animations
  animateOnScroll();
}

// Category Filter
document.querySelectorAll('.category-btn').forEach((button) => {
  button.addEventListener('click', () => {
    // Update active state
    document.querySelectorAll('.category-btn').forEach((btn) => {
      btn.classList.remove('active');
    });
    button.classList.add('active');

    // Filter products
    const category = button.getAttribute('data-category');
    renderProducts(category);
  });
});

// ============================================
// SHOPPING CART SYSTEM
// ============================================

let cart = JSON.parse(localStorage.getItem('ibfworks-cart')) || [];
let cartUpdateTimeout;

// Add to Cart with Animation
function addToCart(e) {
  const id = e.currentTarget.getAttribute('data-id');
  const name = e.currentTarget.getAttribute('data-name');
  const price = parseInt(e.currentTarget.getAttribute('data-price'));
  const image = e.currentTarget.getAttribute('data-image');

  const existingItem = cart.find((item) => item.id === id);
  const product = products.find((p) => p.id == id);

  if (product) {
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        showNotification(`Stok ${name} hanya tersisa ${product.stock}`, 'warning');
        return;
      }
      existingItem.quantity += 1;
    } else {
      cart.push({
        id,
        name,
        price,
        quantity: 1,
        image,
      });
    }

    debouncedUpdateCart();
    showNotification(`${name} ditambahkan ke keranjang`, 'success');

    // Animation feedback
    e.currentTarget.innerHTML = '<i class="fas fa-check"></i>';
    setTimeout(() => {
      e.currentTarget.innerHTML = '<i class="fas fa-plus"></i>';
    }, 1000);

    // Open cart modal automatically on mobile
    if (window.innerWidth < 768) {
      openCart();
    }
  }
}

// Update Cart with Debounce
function updateCart() {
  const cartCount = document.getElementById('cart-count');
  const cartCountBadge = document.getElementById('cart-count-badge');
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  const cartSummary = document.getElementById('cart-summary');
  const checkoutButton = document.getElementById('checkout-button');
  const emptyCartMessage = document.getElementById('empty-cart-message');

  // Update cart count
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = totalItems;
  cartCountBadge.textContent = totalItems;
  cartCount.style.display = totalItems > 0 ? 'flex' : 'none';

  // Update cart items
  cartItems.innerHTML = '';

  if (cart.length === 0) {
    emptyCartMessage.style.display = 'flex';
    cartItems.appendChild(emptyCartMessage);
    checkoutButton.disabled = true;
    checkoutButton.style.opacity = '0.5';
    checkoutButton.style.cursor = 'not-allowed';
    cartSummary.innerHTML = '';
  } else {
    emptyCartMessage.style.display = 'none';
    checkoutButton.disabled = false;
    checkoutButton.style.opacity = '1';
    checkoutButton.style.cursor = 'pointer';

    let subtotal = 0;
    let totalItemsCount = 0;

    cart.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      totalItemsCount += item.quantity;

      const cartItem = document.createElement('div');
      cartItem.className = 'cart-item';
      cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image || 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'}" alt="${item.name}" loading="lazy">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-header">
                        <h4 class="cart-item-title">${item.name}</h4>
                        <button class="remove-item-btn" data-id="${item.id}" data-index="${index}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                    <div class="cart-item-price">
                        <span class="item-price">Rp ${item.price.toLocaleString('id-ID')}</span>
                        <span class="item-total">Rp ${itemTotal.toLocaleString('id-ID')}</span>
                    </div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn decrease" data-id="${item.id}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="99" data-id="${item.id}">
                        <button class="quantity-btn increase" data-id="${item.id}">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
            `;
      cartItems.appendChild(cartItem);
    });

    // Update summary
    const shippingFee = subtotal >= 100000 ? 0 : 15000;
    const grandTotal = subtotal + shippingFee;

    cartSummary.innerHTML = `
            <div class="summary-item">
                <span>Total Item</span>
                <span>${totalItemsCount} item</span>
            </div>
            <div class="summary-item">
                <span>Subtotal</span>
                <span>Rp ${subtotal.toLocaleString('id-ID')}</span>
            </div>
            <div class="summary-item">
                <span>Ongkos Kirim</span>
                <span>${shippingFee === 0 ? 'GRATIS' : `Rp ${shippingFee.toLocaleString('id-ID')}`}</span>
            </div>
            <div class="summary-item total">
                <span>Total Bayar</span>
                <span>Rp ${grandTotal.toLocaleString('id-ID')}</span>
            </div>
        `;

    // Update cart total
    cartTotal.textContent = `Rp ${grandTotal.toLocaleString('id-ID')}`;
  }

  // Update localStorage
  saveCartToLocalStorage();
  setupCartEventListeners();
}

// Debounced Update for Performance
function debouncedUpdateCart() {
  clearTimeout(cartUpdateTimeout);
  cartUpdateTimeout = setTimeout(updateCart, 50);
}

// Save cart to localStorage
function saveCartToLocalStorage() {
  localStorage.setItem('ibfworks-cart', JSON.stringify(cart));
}

// ============================================
// CART EVENT HANDLERS
// ============================================

function setupCartEventListeners() {
  // Quantity decrease
  document.querySelectorAll('.decrease').forEach((button) => {
    button.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const item = cart.find((item) => item.id === id);
      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        if (confirm(`Hapus ${item.name} dari keranjang?`)) {
          cart = cart.filter((item) => item.id !== id);
          showNotification(`${item.name} dihapus dari keranjang`, 'info');
        } else {
          return;
        }
      }
      debouncedUpdateCart();
    });
  });

  // Quantity increase
  document.querySelectorAll('.increase').forEach((button) => {
    button.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const item = cart.find((item) => item.id === id);
      const product = products.find((p) => p.id == id);

      if (item.quantity >= product.stock) {
        showNotification(`Stok ${item.name} hanya tersisa ${product.stock}`, 'warning');
        return;
      }
      item.quantity += 1;
      debouncedUpdateCart();
    });
  });

  // Quantity input change
  document.querySelectorAll('.quantity-input').forEach((input) => {
    input.addEventListener('change', (e) => {
      const id = e.target.getAttribute('data-id');
      const newQuantity = parseInt(e.target.value);
      const item = cart.find((item) => item.id === id);
      const product = products.find((p) => p.id == id);

      if (item && product && newQuantity >= 1 && newQuantity <= product.stock) {
        item.quantity = newQuantity;
        debouncedUpdateCart();
      } else if (newQuantity > product.stock) {
        e.target.value = product.stock;
        showNotification(`Stok ${item.name} hanya tersisa ${product.stock}`, 'warning');
      } else if (newQuantity < 1) {
        e.target.value = 1;
        item.quantity = 1;
        debouncedUpdateCart();
      }
    });
  });

  // Remove item
  document.querySelectorAll('.remove-item-btn').forEach((button) => {
    button.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const index = parseInt(e.currentTarget.getAttribute('data-index'));
      const itemName = cart[index]?.name;

      if (confirm(`Hapus ${itemName} dari keranjang?`)) {
        cart = cart.filter((item) => item.id !== id);
        debouncedUpdateCart();
        showNotification(`${itemName} dihapus dari keranjang`, 'info');
      }
    });
  });
}

// Clear cart
document.getElementById('clear-cart')?.addEventListener('click', () => {
  if (cart.length === 0) return;

  if (confirm('Apakah Anda yakin ingin mengosongkan keranjang?')) {
    cart = [];
    updateCart();
    showNotification('Keranjang telah dikosongkan', 'info');
  }
});

// ============================================
// CART MODAL CONTROLS
// ============================================

const cartIcon = document.getElementById('cart-icon');
const cartModal = document.getElementById('cart-modal');
const cartBackdrop = document.getElementById('cart-backdrop');
const closeCartButton = document.getElementById('close-cart');

function openCart() {
  cartModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Focus management for accessibility
  setTimeout(() => {
    const closeBtn = document.querySelector('#close-cart');
    if (closeBtn) closeBtn.focus();
  }, 100);
}

function closeCart() {
  cartModal.classList.remove('active');
  document.body.style.overflow = 'auto';

  // Remove any focus from inputs
  document.activeElement?.blur();
}

cartIcon.addEventListener('click', openCart);
closeCartButton.addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

// Keyboard navigation for cart
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && cartModal.classList.contains('active')) {
    closeCart();
  }
});

// ============================================
// CHECKOUT SYSTEM
// ============================================

const checkoutButton = document.getElementById('checkout-button');
const orderWhatsappButton = document.getElementById('order-whatsapp');

function sendWhatsAppOrder() {
  if (cart.length === 0) {
    showNotification('Keranjang belanja Anda kosong. Silakan tambahkan produk terlebih dahulu.', 'warning');
    return;
  }

  // Create order summary
  let message = `*🍕 IBFWORKS.ID - ORDER SUMMARY 🍔*\n`;
  message += `══════════════════════════\n\n`;

  let total = 0;
  let itemCount = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    itemCount += item.quantity;

    message += `*${index + 1}. ${item.name}*\n`;
    message += `   Qty: ${item.quantity} x Rp ${item.price.toLocaleString('id-ID')}\n`;
    message += `   Subtotal: Rp ${itemTotal.toLocaleString('id-ID')}\n\n`;
  });

  message += `══════════════════════════\n`;
  message += `*TOTAL ITEM:* ${itemCount} item\n`;
  message += `*SUB TOTAL:* Rp ${total.toLocaleString('id-ID')}\n`;

  // Shipping fee
  const shippingFee = total >= 100000 ? 0 : 15000;
  message += `*ONGKIR:* ${shippingFee === 0 ? 'GRATIS' : `Rp ${shippingFee.toLocaleString('id-ID')}`}\n`;

  const grandTotal = total + shippingFee;
  message += `*TOTAL BAYAR:* Rp ${grandTotal.toLocaleString('id-ID')}\n\n`;

  message += `══════════════════════════\n`;
  message += `*DATA PENGIRIMAN*\n`;
  message += `Nama: \n`;
  message += `No. HP: \n`;
  message += `Alamat Lengkap: \n`;
  message += `Catatan: \n\n`;

  message += `══════════════════════════\n`;
  message += `*METODE PEMBAYARAN*\n`;
  message += `• Transfer Bank (BCA/BNI/Mandiri)\n`;
  message += `• QRIS\n`;
  message += `• Cash on Delivery (COD)*\n\n`;

  message += `_*COD hanya untuk area tertentu_\n\n`;

  message += `Terima kasih telah memesan! 🍔🍕\n`;
  message += `Pesanan akan diproses setelah konfirmasi.`;

  const phoneNumber = '6281385727874';
  const encodedMessage = encodeURIComponent(message);

  // Close cart modal first
  closeCart();

  // Open WhatsApp in new tab
  setTimeout(() => {
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  }, 300);
}

checkoutButton.addEventListener('click', sendWhatsAppOrder);
orderWhatsappButton.addEventListener('click', (e) => {
  e.preventDefault();
  if (cart.length > 0) {
    openCart();
  } else {
    sendWhatsAppOrder();
  }
});

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.classList.add('show');
  }, 100);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// ============================================
// CONTACT FORM
// ============================================

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // In a real application, you would send this data to a server
    showNotification('Pesan Anda telah terkirim! Kami akan membalasnya segera.', 'success');
    contactForm.reset();
  });
}

// ============================================
// MOBILE OPTIMIZATIONS
// ============================================

function setupMobileOptimizations() {
  // Better touch handling for quantity buttons
  document.addEventListener(
    'touchstart',
    function (e) {
      if (e.target.closest('.quantity-btn') || e.target.closest('.remove-item-btn')) {
        e.preventDefault();
      }
    },
    { passive: false },
  );

  // Swipe to close cart on mobile
  let startX = 0;
  let currentX = 0;
  const cartContent = document.querySelector('.cart-content');

  if (cartContent) {
    cartContent.addEventListener(
      'touchstart',
      (e) => {
        startX = e.touches[0].clientX;
      },
      { passive: true },
    );

    cartContent.addEventListener(
      'touchmove',
      (e) => {
        currentX = e.touches[0].clientX;
        const diff = currentX - startX;

        if (diff > 50) {
          // Swipe right to close
          closeCart();
        }
      },
      { passive: true },
    );
  }
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize components
  renderProducts();
  updateCart();
  setupMobileOptimizations();

  // Add animation delay based on element position
  document.querySelectorAll('[data-delay]').forEach((element) => {
    const delay = element.getAttribute('data-delay');
    element.style.animationDelay = `${delay}s`;
  });

  // Detect device type for optimizations
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (isMobile) {
    document.body.classList.add('is-mobile');
  }
});
