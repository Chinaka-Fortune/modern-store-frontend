
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('cartItemsContainer');
    const subtotalEl = document.getElementById('cartSubtotal');
    const totalEl = document.getElementById('cartTotal');
    const deliveryFee = 2500;
    
    if (!container) return;

    const renderCart = () => {
        if (cart.length === 0) {
            document.getElementById('cartLayout').classList.add('hidden');
            document.getElementById('emptyCart').classList.remove('hidden');
            return;
        }

        document.getElementById('cartLayout').classList.remove('hidden');
        document.getElementById('emptyCart').classList.add('hidden');

        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p style="color: var(--text-muted); font-size: 0.875rem;">${formatCurrency(item.price)}</p>
                </div>
                <div class="qty-controls">
                    <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
                <div style="font-weight: 600; margin-left: 1rem;">
                    ${formatCurrency(item.price * item.quantity)}
                </div>
                <button onclick="removeFromCart(${item.id})" style="margin-left: 1rem; color: var(--error); background: none; border: none; cursor: pointer;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        subtotalEl.innerText = formatCurrency(subtotal);
        totalEl.innerText = formatCurrency(subtotal + deliveryFee);
    };

    window.addEventListener('cartUpdated', renderCart);
    renderCart();
    
    const applyCoupon = document.getElementById('applyCoupon');
    if (applyCoupon) {
        applyCoupon.addEventListener('click', () => {
            const code = document.getElementById('couponCode').value.toUpperCase();
            if (['SAVE10', 'WELCOME15', 'FLASH20'].includes(code)) {
                showNotification(`Coupon ${code} applied successfully!`);
                // Add discount logic here
            } else {
                showNotification('Invalid coupon code', 'error');
            }
        });
    }
});
