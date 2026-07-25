const STOCK_KEY = 'snackShackStockV2';
const STATUS_KEY = 'snackShackOpen';
const products = window.SNACK_CATALOG;
const categoryNames = {pretzels:'Pretzels',popcorn:'Popcorn',chips:'Chips',cookies:'Cookies',fruits:'Fruits',candy:'Candy',beverages:'Beverages'};
const form = document.querySelector('#stock-form');
const inventory = document.querySelector('#inventory');
const message = document.querySelector('#save-message');
const openToggle = document.querySelector('#store-open');

function storedStock() {
  try { return JSON.parse(localStorage.getItem(STOCK_KEY)) || {}; }
  catch { return {}; }
}

function renderInventory(values = storedStock()) {
  inventory.innerHTML = Object.keys(categoryNames).map((category) => {
    const categoryProducts = products.filter((product) => product.category === category);
    const rows = categoryProducts.map((product) => {
      const quantity = values[product.id] ?? product.stock;
      const productImage = product.productImage || `${product.id}.jpg`;
      return `<label class="product-row" for="stock-${product.id}"><img src="assets/snacks/products/${productImage}?v=20260724-2" alt=""><span class="product-name"><strong>${product.brand}</strong><span>${product.name}</span></span><span class="quantity"><small>QUANTITY</small><input id="stock-${product.id}" name="${product.id}" type="number" min="0" max="999" step="1" value="${quantity}" inputmode="numeric"></span></label>`;
    }).join('');
    return `<section class="inventory-group"><h2>${categoryNames[category]} <span>${categoryProducts.length}</span></h2>${rows}</section>`;
  }).join('');
}

function markUnsaved() { message.textContent = 'Unsaved changes'; }
form.addEventListener('input', markUnsaved);
openToggle.addEventListener('change', markUnsaved);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const stock = {};
  products.forEach((product) => {
    const input = form.elements[product.id];
    stock[product.id] = Math.max(0, Math.floor(Number(input.value) || 0));
    input.value = stock[product.id];
  });
  localStorage.setItem(STOCK_KEY, JSON.stringify(stock));
  localStorage.setItem(STATUS_KEY, openToggle.checked ? 'open' : 'closed');
  message.textContent = `Saved at ${new Date().toLocaleTimeString([], {hour:'numeric', minute:'2-digit'})}`;
});
document.querySelector('#reset-stock').addEventListener('click', () => {
  renderInventory(Object.fromEntries(products.map((product) => [product.id, product.stock])));
  markUnsaved();
});
openToggle.checked = localStorage.getItem(STATUS_KEY) !== 'closed';
renderInventory();
