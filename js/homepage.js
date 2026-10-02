import { db } from './firebase-config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

async function loadHomepageProducts() {
    const container = document.getElementById('products-grid');
    container.innerHTML = '';

    const productsRef = collection(db, "products");
    const querySnapshot = await getDocs(productsRef);

    querySnapshot.forEach(function(docSnap) {
        const product = docSnap.data();
        const productId = docSnap.id;

        const link = document.createElement('a');
        link.href = `product.html?id=${productId}`;
        link.classList.add('product-card-link');

        link.innerHTML = `
            <div class="product-card">
                <img src="${product.images[0]}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
            </div>
        `;

        container.appendChild(link);
    });
}

loadHomepageProducts();