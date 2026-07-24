
import {
    getCart,
    saveCart,
    waitForAuthReady
} from './cart-utils.js';

async function renderCart() {
    await waitForAuthReady();
    const cart = await getCart();
    const container = document.getElementById('cart-items');
    const emptyMessage = document.getElementById('empty-message');
    container.innerHTML = '';

    if (cart.length === 0) {
        emptyMessage.style.display = 'block';
        document.querySelector('.cart-summary').style.display = 'none';
        return;
    }

    emptyMessage.style.display = 'none';
    document.querySelector('.cart-summary').style.display = 'block';

    cart.forEach(function(item, index) {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');

        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div>
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-meta">Size: ${item.size}</div>
                <div class="cart-item-qty">
                    <button class="qty-decrease" data-index="${index}">−</button>
                    <span>${item.quantity}</span>
                    <button class="qty-increase" data-index="${index}">+</button>
                </div>
                <button class="cart-item-remove" data-index="${index}">Remove</button>
            </div>
            <div class="cart-item-price">₹${item.price * item.quantity}</div>
        `;

        container.appendChild(itemDiv);
    });

    attachEventListeners();
    updateTotal(cart);
}


function attachEventListeners() {
    document.querySelectorAll('.qty-increase').forEach(function(btn) {
        btn.addEventListener('click', async function() {
            const cart = await getCart();
            const index = btn.dataset.index;
            cart[index].quantity += 1;
            await saveCart(cart);
            renderCart();
        });
    });

    document.querySelectorAll('.qty-decrease').forEach(function(btn) {
        btn.addEventListener('click', async function() {
            const cart = await getCart();
            const index = btn.dataset.index;
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
                await saveCart(cart);
                renderCart();
            }
        });
    });

    document.querySelectorAll('.cart-item-remove').forEach(function(btn) {
        btn.addEventListener('click', async function() {
            const cart = await getCart();
            const index = btn.dataset.index;
            cart.splice(index, 1);
            await saveCart(cart);
            renderCart();
        });
    });
}

function updateTotal(cart) {
    const total = cart.reduce(function(sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);
    document.getElementById('cart-total').textContent = `₹${total}`;
}


renderCart();