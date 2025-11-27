/**
 * StockX Utility Functions & Mock Data
 */

// --- Mock Data ---

const MOCK_USER = {
  name: "Alex Warehouse",
  role: "Inventory Manager",
  email: "alex@stockx.com",
  avatar: "https://ui-avatars.com/api/?name=Alex+Warehouse&background=f97316&color=fff"
};

const MOCK_KPI = {
  totalProducts: 1240,
  lowStock: 15,
  pendingReceipts: 3,
  pendingDeliveries: 8,
  transfersScheduled: 2
};

const MOCK_INVENTORY = [
  { id: 1, name: "Steel Rod 10mm", sku: "ST-ROD-010", category: "Raw Material", stock: 450, unit: "kg", status: "In Stock" },
  { id: 2, name: "Aluminum Sheet 2mm", sku: "AL-SHT-002", category: "Raw Material", stock: 12, unit: "sheet", status: "Low Stock" },
  { id: 3, name: "Industrial Bolt M12", sku: "FX-BLT-M12", category: "Fasteners", stock: 5000, unit: "pcs", status: "In Stock" },
  { id: 4, name: "Safety Gloves (L)", sku: "SF-GLV-00L", category: "Safety", stock: 0, unit: "pair", status: "Out of Stock" },
  { id: 5, name: "Packaging Box A4", sku: "PK-BOX-0A4", category: "Packaging", stock: 1200, unit: "pcs", status: "In Stock" }
];

const MOCK_MOVEMENTS = [
  { id: "MV-001", type: "Receipt", date: "2023-10-25", reference: "PO-4421", items: "Steel Rod 10mm", qty: "+500 kg", status: "Done" },
  { id: "MV-002", type: "Delivery", date: "2023-10-26", reference: "SO-9921", items: "Industrial Bolt M12", qty: "-200 pcs", status: "Done" },
  { id: "MV-003", type: "Transfer", date: "2023-10-27", reference: "INT-101", items: "Aluminum Sheet", qty: "50 sheets", status: "Pending" },
  { id: "MV-004", type: "Adjustment", date: "2023-10-27", reference: "ADJ-004", items: "Safety Gloves", qty: "-2 pairs", status: "Done" }
];

// --- Formatters ---

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

// --- DOM Helpers ---

const getStatusBadge = (status) => {
  let type = 'neutral';
  const s = status.toLowerCase();
  
  if (['done', 'ready', 'in stock'].includes(s)) type = 'success';
  if (['waiting', 'pending', 'draft', 'low stock'].includes(s)) type = 'warning';
  if (['canceled', 'out of stock', 'critical'].includes(s)) type = 'danger';

  return `<span class="badge badge-${type}">${status}</span>`;
};

// --- Auth Simulation ---

const checkAuth = () => {
  const token = localStorage.getItem('stockx_token');
  if (!token && !window.location.pathname.includes('login.html') && !window.location.pathname.includes('index.html')) {
    window.location.href = 'login.html';
  }
  return token;
};

const logout = () => {
  localStorage.removeItem('stockx_token');
  window.location.href = 'index.html';
};

// --- Export (Global Scope for Vanilla JS) ---
window.StockX = {
  data: {
    user: MOCK_USER,
    kpi: MOCK_KPI,
    inventory: MOCK_INVENTORY,
    movements: MOCK_MOVEMENTS
  },
  utils: {
    formatCurrency,
    formatDate,
    getStatusBadge,
    checkAuth,
    logout
  }
};
