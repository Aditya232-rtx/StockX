/**
 * StockX Navigation Component
 * Renders the sidebar and handles active states.
 */

document.addEventListener('DOMContentLoaded', () => {
  const sidebarContainer = document.getElementById('sidebar-container');

  if (sidebarContainer) {
    renderSidebar(sidebarContainer);
  }
});

function renderSidebar(container) {
  const currentPath = window.location.pathname.split('/').pop();

  const menuItems = [
    { name: 'Dashboard', icon: '📊', link: '../dashboard.html' },
    { name: 'Products', icon: '📦', link: '../products.html' },
    { name: 'Receipts', icon: '📥', link: '../receipts.html' },
    { name: 'Deliveries', icon: '📤', link: '../deliveries.html' },
    { name: 'Adjustments', icon: '⚖️', link: '../adjustments.html' },
    { name: 'Stock Ledger', icon: '📜', link: '../move-history.html' },
    { name: 'Warehouses', icon: '🏭', link: '../warehouses.html' },
    { name: 'Profile', icon: '👤', link: '../profile.html' },
  ];

  const user = window.StockX?.data.user || { name: 'User', role: 'Staff' };

  const html = `
    <div class="sidebar-header" style="padding: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.1);">
      <h2 style="font-family: var(--font-heading); font-size: 1.5rem; letter-spacing: 0.1em; color: var(--color-accent);">STOCK<span style="color: white;">X</span></h2>
    </div>
    
    <nav style="flex: 1; padding: 1rem 0;">
      <ul style="display: flex; flex-direction: column; gap: 0.25rem;">
        ${menuItems.map(item => {
    const isActive = currentPath === item.link || (currentPath === '' && item.link === 'dashboard.html');
    const bg = isActive ? 'rgba(249, 115, 22, 0.1)' : 'transparent';
    const color = isActive ? 'var(--color-accent)' : 'var(--color-text-muted)';
    const border = isActive ? 'var(--color-accent)' : 'transparent';

    return `
            <li>
              <a href="${item.link}" style="
                display: flex; 
                align-items: center; 
                gap: 0.75rem; 
                padding: 0.75rem 1.5rem; 
                color: ${color}; 
                background: ${bg};
                border-right: 3px solid ${border};
                transition: all 0.2s;
              " onmouseover="this.style.color='var(--color-text-inverted)'" onmouseout="this.style.color='${color}'">
                <span>${item.icon}</span>
                <span style="font-weight: 500; letter-spacing: 0.02em;">${item.name}</span>
              </a>
            </li>
          `;
  }).join('')}
      </ul>
    </nav>

    <div class="sidebar-footer" style="padding: 1.5rem; border-top: 1px solid rgba(255,255,255,0.1);">
      <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;">
        <div style="width: 32px; height: 32px; background: var(--color-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; color: white;">
          ${user.name.charAt(0)}
        </div>
        <div>
          <div style="font-size: 0.875rem; font-weight: 600; color: white;">${user.name}</div>
          <div style="font-size: 0.75rem; color: var(--color-text-muted);">${user.role}</div>
        </div>
      </div>
      <button onclick="window.StockX.utils.logout()" style="
        width: 100%; 
        padding: 0.5rem; 
        background: transparent; 
        border: 1px solid var(--color-text-muted); 
        color: var(--color-text-muted); 
        border-radius: var(--radius-sm);
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      ">Logout</button>
    </div>
  `;

  container.innerHTML = html;
  container.classList.add('sidebar');
}
