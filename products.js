// Products Page JavaScript
// Handles filtering, sorting, and product display

document.addEventListener('DOMContentLoaded', function () {
    initProductFilters();
});

function initProductFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const sortSelect = document.getElementById('sort-select');

    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', sortProducts);
    }
}

function filterProducts() {
    const categoryFilter = document.getElementById('category-filter');
    const selectedCategory = categoryFilter.value;
    const products = document.querySelectorAll('.product-card');

    let visibleCount = 0;

    products.forEach(product => {
        const productCategory = product.getAttribute('data-category');

        if (selectedCategory === 'all' || productCategory === selectedCategory) {
            product.style.display = 'block';
            visibleCount++;
        } else {
            product.style.display = 'none';
        }
    });

    // Announce results
    const categoryName = categoryFilter.options[categoryFilter.selectedIndex].text;
    window.AccessShop.announce(`Showing ${visibleCount} products in ${categoryName} category`);
}

function sortProducts() {
    const sortSelect = document.getElementById('sort-select');
    const sortValue = sortSelect.value;
    const container = document.getElementById('products-container');
    const products = Array.from(document.querySelectorAll('.product-card'));

    products.sort((a, b) => {
        switch (sortValue) {
            case 'price-low':
                return parseFloat(a.getAttribute('data-price')) - parseFloat(b.getAttribute('data-price'));

            case 'price-high':
                return parseFloat(b.getAttribute('data-price')) - parseFloat(a.getAttribute('data-price'));

            case 'rating':
                return parseFloat(b.getAttribute('data-rating')) - parseFloat(a.getAttribute('data-rating'));

            case 'name':
                const nameA = a.querySelector('.product-title').textContent;
                const nameB = b.querySelector('.product-title').textContent;
                return nameA.localeCompare(nameB);

            default: // featured
                return 0;
        }
    });

    // Re-append products in sorted order
    products.forEach(product => {
        container.appendChild(product);
    });

    // Announce sorting
    const sortName = sortSelect.options[sortSelect.selectedIndex].text;
    window.AccessShop.announce(`Products sorted by ${sortName}`);
}

// Add additional CSS for filter controls
const style = document.createElement('style');
style.textContent = `
    .filter-controls {
        background: var(--bg-secondary);
        padding: var(--spacing-lg);
        border-radius: 12px;
        margin-bottom: var(--spacing-lg);
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-md);
        align-items: center;
        border: 2px solid var(--border-color);
    }

    .filter-controls label {
        font-size: var(--font-size-base);
        color: var(--text-primary);
    }

    .filter-select {
        padding: var(--spacing-sm) var(--spacing-md);
        font-size: var(--font-size-base);
        font-family: var(--font-family);
        border: 3px solid var(--border-color);
        border-radius: 8px;
        background: var(--bg-primary);
        color: var(--text-primary);
        cursor: pointer;
        transition: all var(--transition-speed);
        min-width: 200px;
    }

    .filter-select:hover {
        border-color: var(--primary-color);
    }

    .filter-select:focus {
        outline: var(--focus-outline);
        outline-offset: var(--focus-offset);
        border-color: var(--primary-color);
    }

    @media (max-width: 768px) {
        .filter-controls {
            flex-direction: column;
            align-items: stretch;
        }

        .filter-select {
            width: 100%;
        }
    }
`;
document.head.appendChild(style);
