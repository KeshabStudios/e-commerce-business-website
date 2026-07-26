// utils/cart.js
import { showToast, showConfirmToast } from './toast.js';

export function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // চেক করা প্রোডাক্টটি ইতিমধ্যে আছে কিনা
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        showToast('এই পণ্যটি ইতিমধ্যে কার্টে আছে!', 'warning');
        return;
    }

    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // কনফার্মেশন টোস্ট দেখানো
    showConfirmToast('✅ ব্যাগে যোগ করা হয়েছে! কার্ট দেখতে চান?', {
        confirmText: 'হ্যাঁ, দেখব',
        cancelText: 'পরে দেখব',
        onConfirm: () => {
            window.location.href = 'cart.html';
        }
    });
}

export function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

export function clearCart() {
    localStorage.removeItem('cart');
    updateCartCount();
}

export function updateCartCount() {
    const cart = getCart();
    const badges = document.querySelectorAll('.cart-count');
    badges.forEach(b => b.innerText = cart.length);
}

// পেজ লোড হলে কাউন্ট আপডেট হবে
updateCartCount();