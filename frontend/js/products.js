/**
 * Products Page Script
 */

document.addEventListener('DOMContentLoaded', () => {
    window.StockX.utils.checkAuth();
    renderProducts(window.StockX.data.inventory);
    setupFilters();
});

function renderProducts(products) {
    const tbody = document.getElementById('products-table-body');

    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No products found</td></tr>';
        return;
    }

    tbody.innerHTML = products.map(product => `
    <tr>
      <td class="font-bold">${product.name}</td>
      <td class="font-mono text-sm">${product.sku}</td>
      <td><span class="badge badge-neutral">${product.category}</span></td>
      <td class="font-mono font-bold">${product.stock}</td>
      <td class="text-sm text-muted">${product.unit}</td>
      <td>${window.StockX.utils.getStatusBadge(product.status)}</td>
      <td>
        <a href="product-form.html?id=${product.id}" class="btn btn-secondary" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">Edit</a>
      </td>
    </tr>
  `).join('');
}

function setupFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const statusFilter = document.getElementById('statusFilter');

    const filterData = () => {
        const term = searchInput.value.toLowerCase();
        const cat = categoryFilter.value;
        const stat = statusFilter.value;

        const filtered = window.StockX.data.inventory.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term);
            const matchesCat = cat ? p.category === cat : true;
            const matchesStat = stat ? p.status === stat : true;
            return matchesSearch && matchesCat && matchesStat;
        });

        renderProducts(filtered);
    };

    searchInput.addEventListener('input', filterData);
    categoryFilter.addEventListener('change', filterData);
    statusFilter.addEventListener('change', filterData);
}
