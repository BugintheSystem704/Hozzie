import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCMsmz_ACY81tfUEMul_st8yWtHpK8PNgs",
    authDomain: "hozzie.firebaseapp.com",
    projectId: "hozzie",
    storageBucket: "hozzie.firebasestorage.app",
    messagingSenderId: "111596546452",
    appId: "1:111596546452:web:e48f49ae9e1780859b4781"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };