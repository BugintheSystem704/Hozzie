import { app } from './firebase-config.js';

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import { mergeCartOnLogin } from './cart-utils.js';
const auth = getAuth(app);

let isSignUpMode = false;

const form = document.getElementById('auth-form');
const emailInput = document.getElementById('email-input');
const passwordInput = document.getElementById('password-input');
const errorMessage = document.getElementById('auth-error');
const authTitle = document.getElementById('auth-title');
const submitBtn = document.getElementById('submit-btn');
const toggleText = document.getElementById('toggle-text');
const toggleLink = document.getElementById('toggle-link');


toggleLink.addEventListener('click', function(e) {
    e.preventDefault();
    isSignUpMode = !isSignUpMode;

    if (isSignUpMode) {
        authTitle.textContent = 'Sign Up';
        submitBtn.textContent = 'Sign Up';
        toggleText.textContent = 'Already have an account?';
        toggleLink.textContent = 'Sign In';
    } else {
        authTitle.textContent = 'Sign In';
        submitBtn.textContent = 'Sign In';
        toggleText.textContent = "Don't have an account?";
        toggleLink.textContent = 'Sign Up';
    }
    errorMessage.textContent = '';
});


form.addEventListener('submit', function(e) {
    e.preventDefault();
    errorMessage.textContent = '';

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (password.length < 6) {
        errorMessage.textContent = 'Password must be at least 6 characters.';
        return;
    }

    if (isSignUpMode) {
        createUserWithEmailAndPassword(auth, email, password)
            .then(async function() {
                await mergeCartOnLogin();
                window.location.href = 'index.html';
            })
            .catch(function(error) {
                errorMessage.textContent = getFriendlyError(error.code);
            });
    } else {
        signInWithEmailAndPassword(auth, email, password)
            .then(async function() {
                await mergeCartOnLogin();
                window.location.href = 'index.html';
            })
            .catch(function(error) {
                errorMessage.textContent = getFriendlyError(error.code);
            });
    }
});


function getFriendlyError(code) {
    switch (code) {
        case 'auth/email-already-in-use':
            return 'An account with this email already exists.';
        case 'auth/invalid-email':
            return 'Please enter a valid email address.';
        case 'auth/weak-password':
            return 'Password must be at least 6 characters.';
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
            return 'Incorrect email or password.';
        default:
            return 'Something went wrong. Please try again.';
    }
}


document.getElementById('google-btn').addEventListener('click', function() {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
        .then(async function() {
            await mergeCartOnLogin();
            window.location.href = 'index.html';
        })
        .catch(function(error) {
            errorMessage.textContent = 'Google sign-in failed. Please try again.';
        });
});