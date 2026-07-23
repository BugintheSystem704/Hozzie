let currentProduct = null;
let currentProductId = null;

import { db } from './firebase-config.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

async function loadProduct() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        console.log("No product ID found in URL");
        return;
    }

    const productRef = doc(db, "products", productId);
    const productSnap = await getDoc(productRef);

    if (productSnap.exists()) {
        const product = productSnap.data();
        currentProduct = product;
        currentProductId = productId;
        document.querySelector('.product-name').textContent = product.name;
        document.querySelector('.product-price').textContent = `₹${product.price}`;
        document.querySelector('.product-subline').textContent = product.subline;
        document.querySelector('.product-description').textContent = product.description;
        renderGallery(product.images);
        renderSizes(product.sizes);
    } else {
        console.log("No such product found");
    }
}
loadProduct();


function renderGallery(images) {
    const mainImage = document.getElementById('main-image');
    const thumbnailsContainer = document.getElementById('thumbnails');
    thumbnailsContainer.innerHTML = '';

    mainImage.src = images[0];

    images.forEach(function(imgSrc, index) {
        const thumb = document.createElement('img');
        thumb.src = imgSrc;
        thumb.classList.add('thumb');
        if (index === 0) {
            thumb.classList.add('active');
        }

        thumb.addEventListener('click', function() {
            mainImage.src = thumb.src;
            document.querySelectorAll('.thumb').forEach(function(t) {
                t.classList.remove('active');
            });
            thumb.classList.add('active');
        });

        thumbnailsContainer.appendChild(thumb);
    });
}

function renderSizes(sizes) {
    const container = document.getElementById('size-selector');
    container.innerHTML = '';

    sizes.forEach(function(size) {
        const btn = document.createElement('button');
        btn.classList.add('size-btn');
        btn.textContent = size;

        btn.addEventListener('click', function() {
            document.querySelectorAll('.size-btn').forEach(function(b) {
                b.classList.remove('active');
            });
            btn.classList.add('active');
        });

        container.appendChild(btn);
    });

    container.children[0].classList.add('active');
}

const qtyValue = document.getElementById('qty-value');
const qtyMinus = document.getElementById('qty-minus');
const qtyPlus = document.getElementById('qty-plus');

qtyPlus.addEventListener('click', function() {
    let currentQty = parseInt(qtyValue.textContent);
    qtyValue.textContent = currentQty + 1;
});

qtyMinus.addEventListener('click', function() {
    let currentQty = parseInt(qtyValue.textContent);
    if (currentQty > 1) {
        qtyValue.textContent = currentQty - 1;
    }
});


function getCart() {
    const cartData = localStorage.getItem('cart');
    return cartData ? JSON.parse(cartData) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}


function addToCart() {
    const selectedSizeBtn = document.querySelector('.size-btn.active');
    const size = selectedSizeBtn.textContent;
    const quantity = parseInt(qtyValue.textContent);

    const cart = getCart();

    const existingItem = cart.find(function(item) {
        return item.id === currentProductId && item.size === size;
    });

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: currentProductId,
            name: currentProduct.name,
            price: currentProduct.price,
            size: size,
            quantity: quantity,
            image: currentProduct.images[0]
        });
    }

    saveCart(cart);
}

document.querySelector('.btn-primary').addEventListener('click', function() {
    addToCart();
    const btn = document.querySelector('.btn-primary');
    btn.textContent = 'Added ✓';
    setTimeout(function() {
        btn.textContent = 'Add to Cart';
    }, 1500);
});

document.querySelector('.btn-secondary').addEventListener('click', function() {
    addToCart();
    window.location.href = 'cart.html';
});