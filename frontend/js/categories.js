/**
 * Categories Script
 */

document.addEventListener('DOMContentLoaded', () => {
    window.StockX.utils.checkAuth();
});

function openModal(type) {
    // Simple alert for demo, ideally would be a modal
    const name = prompt("Enter Category Name:");
    if (name) {
        alert(`Category "${name}" created!`);
        location.reload();
    }
}
