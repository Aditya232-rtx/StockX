/**
 * Product Form Script
 */

document.addEventListener('DOMContentLoaded', () => {
    window.StockX.utils.checkAuth();

    const form = document.getElementById('productForm');
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    // If editing, load data
    if (productId) {
        document.getElementById('pageTitle').innerText = 'Edit Product';
        loadProductData(productId);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simulate Save
        const btn = document.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = 'Saving...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Product saved successfully!');
            window.location.href = 'products.html';
        }, 1000);
    });
});

function loadProductData(id) {
    // Find product in mock data
    const product = window.StockX.data.inventory.find(p => p.id == id);

    if (product) {
        document.getElementById('name').value = product.name;
        document.getElementById('sku').value = product.sku;
        document.getElementById('category').value = product.category;
        document.getElementById('unit').value = product.unit;
        // Disable initial stock for edit
        document.getElementById('initialStock').disabled = true;
    }
}
