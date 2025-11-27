/**
 * Move History Script
 */

document.addEventListener('DOMContentLoaded', () => {
    window.StockX.utils.checkAuth();
    renderLedger();
});

function renderLedger() {
    const movements = window.StockX.data.movements;
    const tbody = document.getElementById('ledger-table-body');

    tbody.innerHTML = movements.map(move => `
    <tr>
      <td class="text-sm text-muted">${window.StockX.utils.formatDate(move.date)}</td>
      <td class="font-mono font-bold text-accent">${move.reference}</td>
      <td>${move.items}</td>
      <td class="text-sm">Vendor / Stock</td>
      <td class="text-sm">Warehouse A</td>
      <td class="font-mono font-bold">${move.qty}</td>
      <td>${window.StockX.utils.getStatusBadge(move.status)}</td>
    </tr>
  `).join('');
}
