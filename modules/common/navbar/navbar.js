import { auth, loginWithGoogle } from '../../../config/firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getCart } from '../../../utils/cart.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db } from '../../../config/firebase-config.js';
import { isAdmin } from '../../../utils/auth-helper.js';
import { t, switchLang, getLang, onLangChange, translatePage, initLang } from '../../../utils/i18n.js';

// মেনুবার লোড করার ফাংশন
export async function loadNavbar() {
    const navContainer = document.querySelector('.navbar');
    if (!navContainer) return;

    initLang();

    // দোকানের তথ্য লোড করা
    let shopName = 'SootBoot';
    let shopLogo = '';
    
    try {
        const shopRef = doc(db, "settings", "shopInfo");
        const shopSnap = await getDoc(shopRef);
        if (shopSnap.exists()) {
            const shopData = shopSnap.data();
            shopName = shopData.name || 'SootBoot';
            shopLogo = shopData.logo || '';
        }
    } catch (error) {
        console.log('Shop info load error:', error);
    }

    const currentLang = getLang();

    navContainer.innerHTML = `
        <div class="nav-container">
            <!-- লোগো এবং নাম একসাথে -->
            <a href="index.html" class="nav-logo">
                <img id="nav-logo-img" src="${shopLogo}" alt="Logo" style="${shopLogo ? 'display:inline; max-height:40px; margin-right:8px;' : 'display:none;'}">
                <span id="dynamic-nav-logo">${shopName}</span>
            </a>
            
            <!-- হ্যামবার্গার বাটন (মোবাইলের জন্য) -->
            <div class="hamburger" id="mobile-menu-btn">
                <span></span>
                <span></span>
                <span></span>
            </div>
            
            <!-- মেনু আইটেম -->
            <ul class="nav-menu" id="nav-menu">
                <li>
                    <a href="index.html" class="nav-link">
                        <span class="icon">🏠</span> <span data-i18n="home">${t('home')}</span>
                    </a>
                </li>
                <li>
                    <a href="shop.html" class="nav-link">
                        <span class="icon">🛍️</span> <span data-i18n="collection">${t('collection')}</span>
                    </a>
                </li>
                
                <!-- কার্ট -->
                <li>
                    <a href="cart.html" class="nav-link cart-btn">
                        <span class="icon">🛒</span> <span data-i18n="cart">${t('cart')}</span>
                        <span class="cart-badge" id="cart-count">0</span>
                    </a>
                </li>

                <!-- ল্যাঙ্গুয়েজ সুইচার -->
                <li class="lang-switcher-item">
                    <button class="lang-toggle" id="lang-toggle-btn" title="${t('languageLabel')}">
                        <span class="lang-icon">🌐</span>
                        <span class="lang-current">${currentLang === 'bn' ? 'বাংলা' : 'EN'}</span>
                    </button>
                </li>

                <!-- লগইন / প্রোফাইল (ডাইনামিক) -->
                <li id="auth-menu">
                    <button id="login-btn" class="btn-login">
                        <span class="icon">🔑</span> <span data-i18n="login">${t('login')}</span>
                    </button>
                </li>
            </ul>
        </div>
    `;

    // ইভেন্ট লিসেনার এবং লজিক সেটআপ
    setupNavbarLogic();
}

function setupNavbarLogic() {
    // ১. মোবাইল মেনু টগল + ওভারলে
    const hamburger = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    // ওভারলে এলিমেন্ট তৈরি
    let overlay = document.getElementById('nav-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'nav-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.4);
            backdrop-filter: blur(3px);
            z-index: 998;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s ease, visibility 0.3s ease;
        `;
        document.body.appendChild(overlay);
    }

    function openMenu() {
        hamburger.classList.add('active');
        navMenu.classList.add('active');
        overlay.style.opacity = '1';
        overlay.style.visibility = 'visible';
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.style.opacity = '0';
        overlay.style.visibility = 'hidden';
        document.body.style.overflow = '';
    }

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    // ওভারলে ক্লিক করলে মেনু বন্ধ
    overlay.addEventListener('click', closeMenu);

    // মেনুর কোনো লিংক ক্লিক করলে মেনু বন্ধ (ESC কী)
    navMenu.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('click', () => {
            // ল্যাঙ্গুয়েজ বাটনে ক্লিক করলে মেনু বন্ধ হবে না
            if (!el.closest('.lang-switcher-item')) {
                closeMenu();
            }
        });
    });

    // ESC কী প্রেস করলে মেনু বন্ধ
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });

    // ২. কার্ট কাউন্ট আপডেট
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const cart = getCart();
        cartCount.innerText = cart.length;
    }

    // ৩. ল্যাঙ্গুয়েজ টগল
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            const current = getLang();
            const next = current === 'bn' ? 'en' : 'bn';
            switchLang(next);
            // বাটনের টেক্সট আপডেট
            const label = langBtn.querySelector('.lang-current');
            if (label) label.textContent = next === 'bn' ? 'বাংলা' : 'EN';
            // নেভ লিংকগুলোর টেক্সট আপডেট
            translatePage();
        });
    }

    // ৪. লগইন বাটন লজিক
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', async () => {
            try { await loginWithGoogle(); } catch (e) { console.log(e); }
        });
    }

    // ৫. ইউজার চেক (প্রোফাইল ছবি ও নাম দেখানো)
    onAuthStateChanged(auth, async (user) => {
        const menu = document.getElementById('auth-menu');
        if (user) {
            const userImg = user.photoURL || 'https://via.placeholder.com/35';
            const userName = user.displayName.split(' ')[0];

            let html = `
                <a href="profile.html" class="nav-link profile-link" title="${t('myProfile')}">
                    <img src="${userImg}" class="nav-user-img">
                    <span>${userName}</span>
                </a>
            `;
            
            const isUserAdmin = await isAdmin(user.email);
            if(isUserAdmin) {
                html += `
                    <a href="dashboard.html" class="admin-badge" title="${t('adminDashboard')}">
                        ⚙️
                    </a>
                `;
            }
            menu.innerHTML = html;
        }
    });

    // ৬. ল্যাঙ্গুয়েজ পরিবর্তনে নেভবার টেক্সট আপডেট
    onLangChange(() => {
        translatePage();
        const btn = document.getElementById('lang-toggle-btn');
        if (btn) {
            const label = btn.querySelector('.lang-current');
            if (label) label.textContent = getLang() === 'bn' ? 'বাংলা' : 'EN';
        }
    });
}