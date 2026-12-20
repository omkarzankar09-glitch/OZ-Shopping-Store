'use strict';

// Product data lives in one array. Add or edit products here to update the catalog.
const products = [
  {id:1,name:'Everyday Analog Watch',category:'Accessories',price:2499,tag:'Bestseller',rating:'4.8',image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85'},
  {id:2,name:'Classic Runner Sneakers',category:'Footwear',price:3299,tag:'Popular',rating:'4.7',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85'},
  {id:3,name:'Studio Wireless Headphones',category:'Electronics',price:2799,tag:'New',rating:'4.9',image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85'},
  {id:4,name:'Minimal Ceramic Vase',category:'Home',price:899,tag:'Just in',rating:'4.6',image:'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85'},
  {id:5,name:'Everyday Canvas Tote',category:'Accessories',price:699,tag:'Everyday pick',rating:'4.7',image:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=85'},
  {id:6,name:'Classic Sunglasses',category:'Accessories',price:1199,tag:'Bestseller',rating:'4.8',image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85'},
  {id:7,name:'Soft Knit Sweatshirt',category:'Clothing',price:1599,tag:'Comfort pick',rating:'4.6',image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85'},
  {id:8,name:'Daily Carry Backpack',category:'Accessories',price:1899,tag:'Popular',rating:'4.8',image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85'},
  {id:9,name:'Modern Desk Lamp',category:'Home',price:1399,tag:'New',rating:'4.5',image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85'},
  {id:10,name:'Portable Bluetooth Speaker',category:'Electronics',price:2199,tag:'Bestseller',rating:'4.7',image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85'},
  {id:11,name:'Relaxed Everyday Shirt',category:'Clothing',price:1299,tag:'Easy wear',rating:'4.6',image:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85'},
  {id:12,name:'Comfort Slide Sandals',category:'Footwear',price:999,tag:'Everyday pick',rating:'4.5',image:'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=85'}
];

const CART_KEY = 'oz-shopping-store-cart';
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const cartDrawer = document.getElementById('cart-drawer');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const drawerBottom = document.getElementById('drawer-bottom');
const toast = document.getElementById('toast');

let cart = loadCart();
let toastTimer;

function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {style:'currency',currency:'INR',maximumFractionDigits:0}).format(amount);
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter(item => products.some(product => product.id === item.id) &&
      Number.isInteger(item.quantity) && item.quantity > 0)
      .map(item => ({id:item.id, quantity:Math.min(item.quantity,99)}));
  } catch (error) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function populateCategories() {
  const categories = [...new Set(products.map(product => product.category))].sort();
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const visibleProducts = products.filter(product => {
    const matchesName = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesName && matchesCategory;
  });

  productGrid.replaceChildren();
  visibleProducts.forEach((product, index) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.animationDelay = `${Math.min(index * 35, 210)}ms`;

    const imageWrap = document.createElement('div');
    imageWrap.className = 'product-image-wrap';
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = product.name;
    image.loading = 'lazy';
    image.onerror = () => { image.src = 'https://placehold.co/700x700/f0eee8/777?text=OZ+Product'; };
    const tag = document.createElement('span');
    tag.className = 'product-tag';
    tag.textContent = product.tag;
    const addButton = document.createElement('button');
    addButton.className = 'add-button';
    addButton.type = 'button';
    addButton.textContent = '+';
    addButton.setAttribute('aria-label', `Add ${product.name} to cart`);
    addButton.addEventListener('click', () => addToCart(product.id));
    imageWrap.append(image, tag, addButton);

    const info = document.createElement('div');
    info.className = 'product-info';
    const category = document.createElement('span');
    category.className = 'product-category';
    category.textContent = product.category;
    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = product.name;
    const bottom = document.createElement('div');
    bottom.className = 'product-bottom';
    const price = document.createElement('strong');
    price.className = 'product-price';
    price.textContent = formatPrice(product.price);
    const rating = document.createElement('span');
    rating.className = 'product-rating';
    rating.textContent = `★ ${product.rating}`;
    bottom.append(price, rating);
    info.append(category, name, bottom);
    card.append(imageWrap, info);
    productGrid.append(card);
  });

  document.getElementById('result-count').textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? 'product' : 'products'}`;
  document.getElementById('empty-state').hidden = visibleProducts.length !== 0;
}

function addToCart(productId) {
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity = Math.min(existing.quantity + 1, 99);
  else cart.push({id:productId, quantity:1});
  updateCart();
  const product = products.find(item => item.id === productId);
  showToast(`${product.name} added to your cart`);
}

function changeQuantity(productId, change) {
  const item = cart.find(entry => entry.id === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== productId);
  else item.quantity = Math.min(item.quantity, 99);
  updateCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
  showToast('Item removed from your cart');
}

function getCartDetails() {
  return cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    return {...product, quantity:item.quantity, lineTotal:product.price * item.quantity};
  });
}

function updateCart() {
  saveCart();
  const details = getCartDetails();
  const itemCount = details.reduce((sum, item) => sum + item.quantity, 0);
  const total = details.reduce((sum, item) => sum + item.lineTotal, 0);
  document.getElementById('cart-count').textContent = itemCount;
  document.getElementById('drawer-item-count').textContent = `(${itemCount})`;
  document.getElementById('cart-subtotal').textContent = formatPrice(total);
  cartItems.replaceChildren();

  details.forEach(item => {
    const line = document.createElement('div');
    line.className = 'cart-line';
    const image = document.createElement('img');
    image.src = item.image;
    image.alt = item.name;
    const info = document.createElement('div');
    info.className = 'cart-line-info';
    const name = document.createElement('h3');
    name.textContent = item.name;
    const category = document.createElement('p');
    category.textContent = item.category;
    const controls = document.createElement('div');
    controls.className = 'quantity-control';
    const decrease = document.createElement('button');
    decrease.type = 'button';
    decrease.textContent = '−';
    decrease.setAttribute('aria-label', `Decrease ${item.name} quantity`);
    decrease.addEventListener('click', () => changeQuantity(item.id, -1));
    const quantity = document.createElement('span');
    quantity.textContent = item.quantity;
    const increase = document.createElement('button');
    increase.type = 'button';
    increase.textContent = '+';
    increase.setAttribute('aria-label', `Increase ${item.name} quantity`);
    increase.addEventListener('click', () => changeQuantity(item.id, 1));
    const remove = document.createElement('button');
    remove.className = 'remove-item';
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => removeFromCart(item.id));
    controls.append(decrease, quantity, increase, remove);
    info.append(name, category, controls);
    const price = document.createElement('strong');
    price.className = 'line-price';
    price.textContent = formatPrice(item.lineTotal);
    line.append(image, info, price);
    cartItems.append(line);
  });

  const isEmpty = details.length === 0;
  cartEmpty.hidden = !isEmpty;
  drawerBottom.hidden = isEmpty;
  cartItems.hidden = isEmpty;
}

function openCart() {
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  overlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
  document.getElementById('close-cart').focus();
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  overlay.classList.remove('visible');
  document.body.style.overflow = '';
}

function showCheckout() {
  if (cart.length === 0) return;
  closeCart();
  const orderLines = document.getElementById('order-lines');
  orderLines.replaceChildren();
  getCartDetails().forEach(item => {
    const line = document.createElement('div');
    line.className = 'order-line';
    const description = document.createElement('span');
    description.textContent = `${item.name} × ${item.quantity}`;
    const amount = document.createElement('strong');
    amount.textContent = formatPrice(item.lineTotal);
    line.append(description, amount);
    orderLines.append(line);
  });
  const total = getCartDetails().reduce((sum, item) => sum + item.lineTotal, 0);
  document.getElementById('order-total').textContent = formatPrice(total);
  const modal = document.getElementById('checkout-modal');
  modal.classList.add('visible');
  modal.setAttribute('aria-hidden', 'false');
  document.getElementById('close-modal').focus();
}

function closeCheckout() {
  const modal = document.getElementById('checkout-modal');
  modal.classList.remove('visible');
  modal.setAttribute('aria-hidden', 'true');
}

function confirmOrder() {
  if (cart.length === 0) return;
  cart = [];
  updateCart();
  closeCheckout();
  showToast('Your demo order is confirmed. Thank you for shopping with OZ!');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// Connect search, category filtering, cart drawer and checkout controls.
searchInput.addEventListener('input', renderProducts);
categoryFilter.addEventListener('change', renderProducts);
document.getElementById('focus-search').addEventListener('click', () => {
  document.getElementById('shop').scrollIntoView({behavior:'smooth'});
  setTimeout(() => searchInput.focus(), 350);
});
document.getElementById('open-cart').addEventListener('click', openCart);
document.getElementById('close-cart').addEventListener('click', closeCart);
document.getElementById('continue-shopping').addEventListener('click', closeCart);
document.getElementById('checkout-button').addEventListener('click', showCheckout);
document.getElementById('close-modal').addEventListener('click', closeCheckout);
document.getElementById('confirm-order').addEventListener('click', confirmOrder);
overlay.addEventListener('click', closeCart);
document.getElementById('checkout-modal').addEventListener('click', event => {
  if (event.target.id === 'checkout-modal') closeCheckout();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeCart();
    closeCheckout();
  }
});

populateCategories();
renderProducts();
updateCart();
