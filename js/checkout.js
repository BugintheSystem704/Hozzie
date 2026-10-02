import { getCart, waitForAuthReady } from './cart-utils.js';

async function init() {
    await waitForAuthReady();
    const cart = await getCart();

    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    renderSummary(cart);
}

function renderSummary(cart) {
    const container = document.getElementById('checkout-items');
    container.innerHTML = '';

    document.getElementById('item-count-text').textContent =
        `${cart.length} item${cart.length !== 1 ? 's' : ''} in your cart`;

    cart.forEach(function(item) {
        const row = document.createElement('div');
        row.classList.add('checkout-item');
        row.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="checkout-item-info">
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-meta">Size: ${item.size} × ${item.quantity}</div>
            </div>
            <div class="checkout-item-price">₹${item.price * item.quantity}</div>
        `;
        container.appendChild(row);
    });

    const total = cart.reduce(function(sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);
    document.getElementById('checkout-total').textContent = `₹${total}`;
}

init();