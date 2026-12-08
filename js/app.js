
// Global State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Utility Functions
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(amount);
};

const showNotification = (message, type = 'success') => {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Cart Logic
const updateCartBadge = () => {
    const badge = document.getElementById('cartCount');
    if (badge) badge.innerText = cart.reduce((acc, item) => acc + item.quantity, 0);
};

const addToCart = (productId, qty = 1) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += qty;
    } else {
        cart.push({ ...product, quantity: qty });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showNotification(`${product.name} added to cart!`);
    
    // Dispatch event for UI updates
    window.dispatchEvent(new Event('cartUpdated'));
};

const removeFromCart = (productId) => {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showNotification('Item removed from cart', 'error');
    window.dispatchEvent(new Event('cartUpdated'));
};

const updateCartQuantity = (productId, delta) => {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartBadge();
            window.dispatchEvent(new Event('cartUpdated'));
        }
    }
};

// Wishlist Logic
const updateWishlistBadge = () => {
    const badge = document.getElementById('wishlistCount');
    if (badge) badge.innerText = wishlist.length;
};

const toggleWishlist = (productId) => {
    const index = wishlist.indexOf(productId);
    const product = products.find(p => p.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification(`${product.name} removed from wishlist`, 'error');
    } else {
        wishlist.push(productId);
        showNotification(`${product.name} added to wishlist`);
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
    window.dispatchEvent(new Event('wishlistUpdated'));
};

// Product Card Generator
const generateProductCard = (product) => {
    const inWishlist = wishlist.includes(product.id);
    return `
        <div class="product-card">
            ${product.discount ? `<span class="discount-badge">-${product.discount}%</span>` : ''}
            <div class="card-actions">
                <button onclick="toggleWishlist(${product.id})" title="Wishlist">
                    <i class="${inWishlist ? 'fas' : 'far'} fa-heart" style="${inWishlist ? 'color: var(--error);' : ''}"></i>
                </button>
                <button onclick="openQuickView(${product.id})" title="Quick View"><i class="far fa-eye"></i></button>
            </div>
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <a href="product.html?id=${product.id}"><h3 class="product-title">${product.name}</h3></a>
                <div class="product-rating">
                    <i class="fas fa-star"></i> ${product.rating} (${product.reviews})
                </div>
                <div class="product-price">
                    <span class="current-price">${formatCurrency(product.price)}</span>
                    ${product.oldPrice ? `<span class="old-price">${formatCurrency(product.oldPrice)}</span>` : ''}
                </div>
                <button onclick="addToCart(${product.id})" class="btn btn-outline btn-block mt-1">Add to Cart</button>
            </div>
        </div>
    `;
};

// Modals
const openQuickView = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('quickViewModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: var(--radius);">
            <div>
                <h2>${product.name}</h2>
                <p style="color: var(--text-muted); margin-bottom: 1rem;">Brand: ${product.brand} | SKU: ${product.sku}</p>
                <h3 style="color: var(--primary); font-size: 1.5rem; margin-bottom: 1rem;">${formatCurrency(product.price)}</h3>
                <p style="margin-bottom: 1.5rem;">${product.description}</p>
                <p style="color: ${product.stock > 0 ? 'var(--success)' : 'var(--error)'}; margin-bottom: 1rem;">
                    ${product.stock > 0 ? 'In Stock (' + product.stock + ')' : 'Out of Stock'}
                </p>
                <button onclick="addToCart(${product.id})" class="btn btn-primary btn-block">Add to Cart</button>
                <a href="product.html?id=${product.id}" class="btn btn-outline btn-block mt-1">View Full Details</a>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
};

// Event Listeners Initialization
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    updateWishlistBadge();
    
    // Header UI interactions
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
    
    const closeAnnouncement = document.getElementById('closeAnnouncement');
    if (closeAnnouncement) {
        closeAnnouncement.addEventListener('click', () => {
            document.getElementById('announcementBar').style.display = 'none';
        });
    }
    
    // Close Modals
    const closeModalBtns = document.querySelectorAll('.close-modal');
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
        });
    });
    
    // Close modal on click outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.remove('active');
        }
    });

    // Global Search
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
        });
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchBtn.click();
        });
    }
});
