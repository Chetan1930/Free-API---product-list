const apiUrl = 'https://api.freeapi.app/api/v1/public/randomproducts';

const searchInput = document.getElementById('searchInput');
const reloadButton = document.getElementById('reloadButton');
const productGrid = document.getElementById('productGrid');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('errorMessage');

let currentProducts = [];

async function fetchProducts() {
    setError('');
    setLoading(true);

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const payload = await response.json();
        const products = payload?.data?.data ?? [];

        if (!Array.isArray(products)) {
            throw new Error('Unexpected API response format.');
        }

        return products;
    } catch (error) {
        setError(error.message || 'Unable to load products.');
        return [];
    } finally {
        setLoading(false);
    }
}

function renderProducts(products) {
    const trimmed = products.slice(0, 50);

    if (trimmed.length === 0) {
        productGrid.innerHTML = '<div class="no-results">No products found. Try another search or reload.</div>';
        return;
    }

    productGrid.innerHTML = trimmed
        .map((product) => {
            const title = escapeHtml(product.title || 'Untitled product');
            const description = escapeHtml(product.description || 'No description available.');
            const brand = escapeHtml(product.brand || 'Unknown brand');
            const category = escapeHtml(product.category || 'Unknown category');
            const price = formatPrice(product.price);
            const stock = product.stock ?? 0;
            const thumbnail = product.thumbnail || 'https://via.placeholder.com/400x300?text=No+Image';

            return `
                <article class="product-card">
                    <img src="${thumbnail}" alt="${title}" loading="lazy" />
                    <div class="product-body">
                        <div class="product-meta">
                            <span>${brand}</span>
                            <span>${category}</span>
                        </div>
                        <h2 class="product-title">${title}</h2>
                        <p class="product-description">${description}</p>
                        <div class="product-footer">
                            <div class="product-price">₹${price}</div>
                            <div class="product-stock">${stock} in stock</div>
                        </div>
                    </div>
                </article>
            `;
        })
        .join('');
}

function formatPrice(value) {
    if (typeof value !== 'number') {
        return 'N/A';
    }
    return value.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function applyFilter() {
    const query = searchInput.value.trim().toLowerCase();

    if (query === '') {
        renderProducts(currentProducts);
        return;
    }

    const filtered = currentProducts.filter((product) => {
        const matchText = [product.title, product.brand, product.category, product.description]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
        return matchText.includes(query);
    });

    renderProducts(filtered);
}

function setLoading(isLoading) {
    loader.classList.toggle('hidden', !isLoading);
}

function setError(message) {
    if (!message) {
        errorMessage.textContent = '';
        errorMessage.classList.add('hidden');
        return;
    }

    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

async function loadProducts() {
    currentProducts = await fetchProducts();
    renderProducts(currentProducts);
}

reloadButton.addEventListener('click', loadProducts);
searchInput.addEventListener('input', applyFilter);

window.addEventListener('DOMContentLoaded', loadProducts);
