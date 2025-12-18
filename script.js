// 1. DATA: Product Inventory
const products = [
    { id: 1, name: "Pro Headphones", price: 250, img: "🎧" },
    { id: 2, name: "Smart Watch", price: 199, img: "⌚" },
    { id: 3, name: "Gaming Mouse", price: 75, img: "🖱️" },
    { id: 4, name: "Leather Bag", price: 120, img: "🎒" }
];

// 2. STATE: Load cart from LocalStorage
let cart = JSON.parse(localStorage.getItem('SWIFT_CART')) || [];

// 3. INITIALIZE PAGE
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateUI();
});

// 4. RENDER PRODUCTS
function renderProducts() {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = products.map(p => `
        <div class="col-md-3">
            <div class="card h-100 shadow-sm product-card p-3">
                <div class="text-center fs-1 py-4 bg-light rounded-3 mb-3">${p.img}</div>
                <div class="card-body p-0">
                    <h5 class="fw-bold">${p.name}</h5>
                    <p class="text-primary fw-bold">$${p.price}</p>
                    <button class="btn btn-primary w-100" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// 5. ADD TO CART FUNCTION
function addToCart(productId) {
    const item = products.find(p => p.id === productId);
    cart.push(item);
    saveAndSync();
}

// 6. REMOVE FROM CART FUNCTION
function removeItem(index) {
    cart.splice(index, 1);
    saveAndSync();
}

// 7. CLEAR CART
function clearCart() {
    cart = [];
    saveAndSync();
}

// 8. SYNC UI AND STORAGE
function saveAndSync() {
    localStorage.setItem('SWIFT_CART', JSON.stringify(cart));
    updateUI();
}

function updateUI() {
    // Update Badge
    const badge = document.getElementById('cartCount');
    badge.innerText = cart.length;
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 300);

    // Update Modal List
    const list = document.getElementById('cartItemsList');
    const totalEl = document.getElementById('cartTotal');

    if (cart.length === 0) {
        list.innerHTML = `<div class="text-center py-4 text-muted">Your cart is empty</div>`;
        totalEl.innerText = "$0.00";
    } else {
        let total = 0;
        list.innerHTML = cart.map((item, index) => {
            total += item.price;
            return `
                <div class="d-flex justify-content-between align-items-center mb-2 p-2 border-bottom">
                    <span>${item.img} ${item.name}</span>
                    <div>
                        <span class="fw-bold me-3">$${item.price}</span>
                        <button class="btn btn-sm btn-outline-danger" onclick="removeItem(${index})">✕</button>
                    </div>
                </div>
            `;
        }).join('');
        totalEl.innerText = `$${total.toFixed(2)}`;
    }
}

// 9. DARK MODE TOGGLE
document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    document.getElementById('themeToggle').innerText = isDark ? "☀️ Light" : "🌙 Mode";
});