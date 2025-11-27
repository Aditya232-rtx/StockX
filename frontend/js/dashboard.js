/**
 * Dashboard Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check Auth
    window.StockX.utils.checkAuth();

    // Load Data
    loadKPIs();
    loadRecentActivity();
});

function loadKPIs() {
    const kpi = window.StockX.data.kpi;

    // Animate Numbers
    animateValue('kpi-total', 0, kpi.totalProducts, 1000);
    animateValue('kpi-low', 0, kpi.lowStock, 1000);
    animateValue('kpi-receipts', 0, kpi.pendingReceipts, 800);
    animateValue('kpi-deliveries', 0, kpi.pendingDeliveries, 800);
}

function loadRecentActivity() {
    const movements = window.StockX.data.movements;
    const tbody = document.getElementById('activity-table-body');

    tbody.innerHTML = movements.map(move => `
    <tr>
      <td class="font-mono font-bold text-accent">${move.reference}</td>
      <td>${move.type}</td>
      <td class="text-muted text-sm">${window.StockX.utils.formatDate(move.date)}</td>
      <td>
        <div class="font-bold">${move.items}</div>
        <div class="text-xs text-muted">${move.qty}</div>
      </td>
      <td>${window.StockX.utils.getStatusBadge(move.status)}</td>
    </tr>
  `).join('');
}

// Helper for number animation
function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    if (!obj) return;

    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}
