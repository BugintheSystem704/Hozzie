import { db } from './firebase-config.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

async function loadProduct() {
    const productRef = doc(db, "products", "mK24V2p19nTVQMc4pUqE");
    const productSnap = await getDoc(productRef);

    if (productSnap.exists()) {
        const product = productSnap.data();
        console.log(product);
    } else {
        console.log("No such product found");
    }
}

loadProduct();
const thumbnails = document.querySelectorAll('.thumb');

const mainImage = document.getElementById('main-image');

thumbnails.forEach(function(thumb) {
    thumb.addEventListener('click', function() {
        mainImage.src = thumb.src;

        thumbnails.forEach(function(t) {
            t.classList.remove('active');
        });
        thumb.classList.add('active');
    });
});
const sizeButtons = document.querySelectorAll('.size-btn');

sizeButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        sizeButtons.forEach(function(b) {
            b.classList.remove('active');
        });
        btn.classList.add('active');
    });
});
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