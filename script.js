const STOCK_KEY = 'snackShackStockV2';
const STATUS_KEY = 'snackShackOpen';
const catalog = window.SNACK_CATALOG;
const filterButtons = document.querySelectorAll('.filter');
const grid = document.querySelector('#snack-grid');
const itemCount = document.querySelector('#item-count');
let activeCategory = 'pretzels';

function getStock() {
  try { return JSON.parse(localStorage.getItem(STOCK_KEY)) || {}; }
  catch { return {}; }
}

function stockMarkup(quantity) {
  if (quantity === 0) return '<span class="stock out-stock">Out of stock</span>';
  if (quantity <= 4) return `<span class="stock low-stock">Low stock · ${quantity} left</span>`;
  return `<span class="stock in-stock">In stock · ${quantity} left</span>`;
}

function renderCategory(category) {
  activeCategory = category;
  const stock = getStock();
  const items = catalog.filter((item) => item.category === category);
  grid.innerHTML = items.map((item) => {
    const quantity = Math.max(0, Number(stock[item.id] ?? item.stock) || 0);
    const productImage = item.productImage || `${item.id}.jpg`;
    return `<article class="snack-card" data-id="${item.id}"><div class="snack-visual product-cutout"><img src="assets/snacks/products/${productImage}?v=20260724-2" alt="${item.brand} ${item.name}"></div><div class="snack-body"><p class="brand-name">${item.brand}</p><div class="card-title"><h3>${item.name}</h3><strong>$${item.price.toFixed(2)}</strong></div><div class="allergen-only"><span>Allergens</span><strong>${item.allergens}</strong></div>${stockMarkup(quantity)}</div></article>`;
  }).join('');
  itemCount.textContent = `${items.length} ${category} available`;
}

function renderStatus() {
  const isOpen = localStorage.getItem(STATUS_KEY) !== 'closed';
  const status = document.querySelector('#store-status');
  status.classList.toggle('closed', !isOpen);
  status.innerHTML = `<span class="status-dot"></span> ${isOpen ? 'Open today at lunch' : 'Closed today'}`;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderCategory(button.dataset.filter);
  });
});

function refresh() { renderCategory(activeCategory); renderStatus(); }
refresh();
window.addEventListener('storage', refresh);
window.addEventListener('focus', refresh);
