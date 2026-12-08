
document.addEventListener('DOMContentLoaded', () => {
    const shopGrid = document.getElementById('shopGrid');
    const noResults = document.getElementById('noResults');
    const categoryFilterList = document.getElementById('categoryFilterList');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const sortSelect = document.getElementById('sortSelect');
    
    if (!shopGrid) return; // Not on shop page

    // State
    let currentProducts = [...products];
    const urlParams = new URLSearchParams(window.location.search);
    const initialCategory = urlParams.get('cat');
    const searchQuery = urlParams.get('search');
    
    let filters = {
        category: initialCategory || 'all',
        maxPrice: 1000000,
        search: searchQuery || ''
    };

    // Initialize UI
    categoryFilterList.innerHTML = `<li data-cat="all" class="${filters.category === 'all' ? 'active-filter' : ''}">All Categories</li>` + 
        categories.map(c => `<li data-cat="${c.name.toLowerCase()}">${c.name}</li>`).join('');

    const applyFiltersAndSort = () => {
        let filtered = products;
        
        if (filters.category !== 'all') {
            filtered = filtered.filter(p => p.category.toLowerCase() === filters.category);
        }
        
        if (filters.search) {
            const q = filters.search.toLowerCase();
            filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
        }
        
        filtered = filtered.filter(p => p.price <= filters.maxPrice);
        
        // Sorting
        const sortMode = sortSelect.value;
        if (sortMode === 'price-asc') filtered.sort((a,b) => a.price - b.price);
        else if (sortMode === 'price-desc') filtered.sort((a,b) => b.price - a.price);
        else if (sortMode === 'rating') filtered.sort((a,b) => b.rating - a.rating);
        else if (sortMode === 'newest') filtered.sort((a,b) => b.newArrival ? 1 : -1);
        else if (sortMode === 'featured') filtered.sort((a,b) => b.featured ? 1 : -1);
        
        renderProducts(filtered);
    };

    const renderProducts = (prodList) => {
        if (prodList.length === 0) {
            shopGrid.innerHTML = '';
            noResults.classList.remove('hidden');
        } else {
            noResults.classList.add('hidden');
            shopGrid.innerHTML = prodList.map(generateProductCard).join('');
        }
    };

    // Event Listeners
    categoryFilterList.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            filters.category = e.target.getAttribute('data-cat');
            applyFiltersAndSort();
        }
    });

    priceRange.addEventListener('input', (e) => {
        const val = e.target.value;
        priceValue.innerText = Number(val).toLocaleString();
        filters.maxPrice = val;
        applyFiltersAndSort();
    });
    
    sortSelect.addEventListener('change', applyFiltersAndSort);

    // Initial render
    applyFiltersAndSort();
});
