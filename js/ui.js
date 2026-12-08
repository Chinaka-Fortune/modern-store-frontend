
document.addEventListener('DOMContentLoaded', () => {
    // Populate Categories
    const categoryGrid = document.getElementById('categoryGrid');
    if (categoryGrid) {
        categoryGrid.innerHTML = categories.map(c => `
            <a href="shop.html?cat=${encodeURIComponent(c.name.toLowerCase())}" class="category-card">
                <i class="${c.icon}"></i>
                <h3>${c.name}</h3>
            </a>
        `).join('');
    }

    // Populate Featured Products
    const featuredGrid = document.getElementById('featuredGrid');
    if (featuredGrid) {
        const featuredProducts = products.filter(p => p.featured).slice(0, 8);
        featuredGrid.innerHTML = featuredProducts.map(generateProductCard).join('');
    }

    // Populate Flash Sale
    const flashSaleGrid = document.getElementById('flashSaleGrid');
    if (flashSaleGrid) {
        const flashProducts = products.filter(p => p.discount > 10).slice(0, 4);
        flashSaleGrid.innerHTML = flashProducts.map(generateProductCard).join('');
    }

    // Countdown Timer logic
    const countdown = () => {
        const countDate = new Date().getTime() + (2 * 24 * 60 * 60 * 1000); // 2 days from now
        setInterval(() => {
            const now = new Date().getTime();
            const gap = countDate - now;
            
            if (gap < 0) return;

            const second = 1000, minute = second * 60, hour = minute * 60, day = hour * 24;
            
            document.getElementById('days').innerText = Math.floor(gap / day).toString().padStart(2, '0');
            document.getElementById('hours').innerText = Math.floor((gap % day) / hour).toString().padStart(2, '0');
            document.getElementById('minutes').innerText = Math.floor((gap % hour) / minute).toString().padStart(2, '0');
            document.getElementById('seconds').innerText = Math.floor((gap % minute) / second).toString().padStart(2, '0');
        }, 1000);
    };
    if (document.getElementById('countdown')) countdown();
});
