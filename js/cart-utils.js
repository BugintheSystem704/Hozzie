import { db } from './firebase-config.js';
import { getAuth , onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const auth = getAuth();

function getLocalCart() {
    const cartData = localStorage.getItem('cart');
    return cartData ? JSON.parse(cartData) : [];
}

function saveLocalCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

async function getCart() {
    const user = auth.currentUser;
    if (user) {
        const cartRef = doc(db, "carts", user.uid);
        const cartSnap = await getDoc(cartRef);
        return cartSnap.exists() ? cartSnap.data().items : [];
    } else {
        return getLocalCart();
    }
}

async function saveCart(cart) {
    const user = auth.currentUser;
    if (user) {
        const cartRef = doc(db, "carts", user.uid);
        await setDoc(cartRef, { items: cart });
    } else {
        saveLocalCart(cart);
    }
}

async function mergeCartOnLogin() {
    const user = auth.currentUser;
    if (!user) return;

    const localCart = getLocalCart();
    if (localCart.length === 0) return;

    const cartRef = doc(db, "carts", user.uid);
    const cartSnap = await getDoc(cartRef);
    const firestoreCart = cartSnap.exists() ? cartSnap.data().items : [];

    localCart.forEach(function(localItem) {
        const existing = firestoreCart.find(function(item) {
            return item.id === localItem.id && item.size === localItem.size;
        });
        if (existing) {
            existing.quantity += localItem.quantity;
        } else {
            firestoreCart.push(localItem);
        }
    });

    await setDoc(cartRef, { items: firestoreCart });
    localStorage.removeItem('cart');
}






function waitForAuthReady() {
    return new Promise(function(resolve) {
        const unsubscribe = onAuthStateChanged(auth, function(user) {
            unsubscribe();
            resolve(user);
        });
    });
}

export { getCart, saveCart, mergeCartOnLogin, waitForAuthReady };