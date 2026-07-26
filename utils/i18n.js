/**
 * i18n — Language Translation System (Bangla / English)
 * 
 * Usage:
 *   import { t, setLang, getLang } from '../../utils/i18n.js';
 *   t('home');        // → "হোম" or "Home"
 *   setLang('en');    // switch to English
 *   setLang('bn');    // switch to Bangla
 *   getLang();        // → "bn" | "en"
 */

const STORAGE_KEY = 'preferred_lang';

const TRANSLATIONS = {
  bn: {
    /* ─── Navbar ─── */
    home: 'হোম',
    collection: 'কালেকশন',
    cart: 'কার্ট',
    login: 'লগইন',
    myProfile: 'আমার প্রোফাইল',
    adminDashboard: 'এডমিন প্যানেল',
    languageLabel: 'ভাষা',
    bn: 'বাংলা',
    en: 'English',

    /* ─── Home page ─── */
    viewCollection: 'কালেকশন দেখুন',
    buyNow: 'এখনই কিনুন',
    noOffersAvailable: 'বর্তমানে কোনো অফার নেই।',
    popularCategories: 'জনপ্রিয় ক্যাটাগরি',
    specialOffers: 'বিশেষ অফারসমূহ',
    newCollection: 'নতুন কালেকশন',
    ourExclusiveVideos: 'আমাদের এক্সক্লুসিভ ভিডিও',
    whyChooseUs: 'কেন আমাদের বাছবেন',
    customerReviews: 'গ্রাহকদের ভালোবাসা',
    ourStory: 'আমাদের গল্প',
    ourStoryTagline: 'ঐতিহ্যবাহী তাঁত শিল্পের এক অনন্য নিদর্শন',
    loading: 'লোড হচ্ছে...',
    price: '₹',
    freeHomeDelivery: 'ফ্রি হোম ডেলিভারি',
    premiumQuality: 'প্রিমিয়াম কোয়ালিটি',
    customerSupport: '২৪/৭ কাস্টমার সাপোর্ট',

    /* ─── Cart ─── */
    yourCart: 'আপনার কার্ট',
    cartEmpty: 'আপনার কার্ট খালি!',
    startShopping: 'শপিং শুরু করুন',
    total: 'মোট',
    proceedToCheckout: 'অর্ডার কনফার্ম করুন',
    remove: 'বাদ দিন',
    orderNow: 'অর্ডার নাও',

    /* ─── Checkout ─── */
    checkoutTitle: 'চেকআউট',
    customerInfo: 'গ্রাহকের তথ্য',
    fullName: 'পূর্ণ নাম',
    phone: 'ফোন নম্বর',
    address: 'ঠিকানা',
    city: 'শহর',
    paymentMethod: 'পেমেন্ট মেথড',
    cashOnDelivery: 'ক্যাশ অন ডেলিভারি',
    bkash: 'বিকাশ',
    placeOrder: 'অর্ডার কনফার্ম করুন',
    orderSummary: 'অর্ডার সামারি',
    orderPlaced: 'আপনার অর্ডার সফলভাবে সম্পন্ন হয়েছে!',
    orderConfirmed: 'অর্ডার কনফার্ম হয়েছে',

    /* ─── Footer ─── */
    quickLinks: 'Quick Links',
    contactUs: 'Contact Us',
    allRightsReserved: 'All Rights Reserved',

    /* ─── Shop / Products ─── */
    allProducts: 'সব প্রোডাক্ট',
    searchProducts: 'প্রোডাক্ট সার্চ করুন...',
    addToCart: 'কার্টে যোগ করুন',
    viewDetails: 'বিস্তারিত দেখুন',
    outOfStock: 'স্টকে নেই',
    inStock: 'স্টকে আছে',
    category: 'ক্যাটাগরি',
    sortBy: 'সাজান',
    latest: 'নতুন',
    priceLowToHigh: 'দাম (কম → বেশি)',
    priceHighToLow: 'দাম (বেশি → কম)',
    noProductsFound: 'কোনো প্রোডাক্ট পাওয়া যায়নি',
    noProductsYet: 'এখনো কোনো প্রোডাক্ট যুক্ত হয়নি',
    noProductsHomeSub: 'শীঘ্রই নতুন কালেকশন আসছে! আমাদের সাথে থাকুন।',
    comingSoon: 'শীঘ্রই আসছে',

    /* ─── Auth ─── */
    loginWithGoogle: 'গুগল দিয়ে লগইন করুন',
    logout: 'লগআউট',
    welcome: 'স্বাগতম',
    adminLogin: 'এডমিন লগইন',

    /* ─── Profile ─── */
    myOrders: 'আমার অর্ডার',
    myAccount: 'আমার অ্যাকাউন্ট',
    orderHistory: 'অর্ডার হিস্টোরি',

    /* ─── Product View Page ─── */
    category: 'ক্যাটাগরি',
    productLoading: 'লোড হচ্ছে...',
    productDescription: 'পণ্যের বিবরণ:',
    addToCartBtn: '🛒 কার্টে যোগ করুন',
    freeDelivery: '🚚 সারা ভারতে ফ্রি ডেলিভারি',
    originalProduct: '💎 ১০০% অরিজিনাল প্রোডাক্ট',
    easyReturn: '🔄 ৭ দিনের সহজ রিটার্ন',
    orderConfirmTitle: 'অর্ডার কনফার্ম করুন',
    orderConfirmSub: 'সঠিক তথ্য দিন যাতে আমরা দ্রুত পৌঁছে দিতে পারি',
    yourName: 'আপনার নাম',
    namePlaceholder: 'নাম লিখুন',
    mobileNumber: 'মোবাইল নম্বর',
    phonePlaceholder: '১০ সংখ্যার মোবাইল নম্বর',
    fullAddress: 'পূর্ণ ঠিকানা',
    addressPlaceholder: 'বাসার নম্বর, রাস্তা, এলাকা, পিন কোড...',
    currentLocation: '📍 বর্তমান ঠিকানা নিন',
    cod: 'ক্যাশ অন ডেলিভারি (COD)',
    orderConfirmBtn: 'অর্ডার কনফার্ম করুন',
    color: '🎨 রঙ',
    material: '🧵 কাপড়',
    materialJewelry: '⚖️ ওজন/ধাতু',
    size: '📏 সাইজ',
    freeSize: 'Free Size',
    stockOut: '🚫 Out of Stock',
    stockOutStatus: 'Stock Out',
    inStockStatus: 'স্টকে আছে',
    pcs: 'পিস',
    whatsAppOrder: 'WhatsApp Order',

    /* ─── General ─── */
    confirm: 'নিশ্চিত করুন',
    cancel: 'বাতিল',
    save: 'সেভ করুন',
    delete: 'মুছে ফেলুন',
    edit: 'এডিট করুন',
    close: 'বন্ধ করুন',
    back: 'পেছনে',
    next: 'পরবর্তী',
  },

  en: {
    /* ─── Navbar ─── */
    home: 'Home',
    collection: 'Collection',
    cart: 'Cart',
    login: 'Login',
    myProfile: 'My Profile',
    adminDashboard: 'Admin Panel',
    languageLabel: 'Language',
    bn: 'Bengali',
    en: 'English',

    /* ─── Home page ─── */
    viewCollection: 'View Collection',
    buyNow: 'Buy Now',
    noOffersAvailable: 'No offers available.',
    popularCategories: 'Popular Categories',
    specialOffers: 'Special Offers',
    newCollection: 'New Collection',
    ourExclusiveVideos: 'Our Exclusive Videos',
    whyChooseUs: 'Why Choose Us',
    customerReviews: 'Customer Reviews',
    ourStory: 'Our Story',
    ourStoryTagline: 'A Unique Legacy of Traditional Weaving',
    loading: 'Loading...',
    price: '₹',
    freeHomeDelivery: 'Free Home Delivery',
    premiumQuality: 'Premium Quality',
    customerSupport: '24/7 Customer Support',

    /* ─── Cart ─── */
    yourCart: 'Your Cart',
    cartEmpty: 'Your cart is empty!',
    startShopping: 'Start Shopping',
    total: 'Total',
    proceedToCheckout: 'Proceed to Checkout',
    remove: 'Remove',
    orderNow: 'Order Now',

    /* ─── Checkout ─── */
    checkoutTitle: 'Checkout',
    customerInfo: 'Customer Info',
    fullName: 'Full Name',
    phone: 'Phone Number',
    address: 'Address',
    city: 'City',
    paymentMethod: 'Payment Method',
    cashOnDelivery: 'Cash on Delivery',
    bkash: 'bKash',
    placeOrder: 'Place Order',
    orderSummary: 'Order Summary',
    orderPlaced: 'Your order has been placed successfully!',
    orderConfirmed: 'Order Confirmed',

    /* ─── Footer ─── */
    quickLinks: 'Quick Links',
    contactUs: 'Contact Us',
    allRightsReserved: 'All Rights Reserved',

    /* ─── Shop / Products ─── */
    allProducts: 'All Products',
    searchProducts: 'Search products...',
    addToCart: 'Add to Cart',
    viewDetails: 'View Details',
    outOfStock: 'Out of Stock',
    inStock: 'In Stock',
    category: 'Category',
    sortBy: 'Sort By',
    latest: 'Latest',
    priceLowToHigh: 'Price (Low → High)',
    priceHighToLow: 'Price (High → Low)',
    noProductsFound: 'No products found',
    noProductsYet: 'No products added yet',
    noProductsHomeSub: 'New collection coming soon! Stay tuned.',
    comingSoon: 'Coming Soon',

    /* ─── Auth ─── */
    loginWithGoogle: 'Login with Google',
    logout: 'Logout',
    welcome: 'Welcome',
    adminLogin: 'Admin Login',

    /* ─── Profile ─── */
    myOrders: 'My Orders',
    myAccount: 'My Account',
    orderHistory: 'Order History',

    /* ─── Product View Page ─── */
    category: 'Category',
    productLoading: 'Loading...',
    productDescription: 'Description:',
    addToCartBtn: '🛒 Add to Cart',
    freeDelivery: '🚚 Free Delivery Across India',
    originalProduct: '💎 100% Original Product',
    easyReturn: '🔄 7 Days Easy Return',
    orderConfirmTitle: 'Confirm Order',
    orderConfirmSub: 'Please provide correct information for fast delivery',
    yourName: 'Your Name',
    namePlaceholder: 'Enter your name',
    mobileNumber: 'Mobile Number',
    phonePlaceholder: '10-digit mobile number',
    fullAddress: 'Full Address',
    addressPlaceholder: 'House no, street, area, pincode...',
    currentLocation: '📍 Get Current Address',
    cod: 'Cash on Delivery (COD)',
    orderConfirmBtn: 'Confirm Order',
    color: '🎨 Color',
    material: '🧵 Fabric',
    materialJewelry: '⚖️ Weight/Metal',
    size: '📏 Size',
    freeSize: 'Free Size',
    stockOut: '🚫 Out of Stock',
    stockOutStatus: 'Stock Out',
    inStockStatus: 'In Stock',
    pcs: 'pcs',
    whatsAppOrder: 'WhatsApp Order',

    /* ─── General ─── */
    confirm: 'Confirm',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    back: 'Back',
    next: 'Next',
  },
};

/** Get the currently active language ('bn' or 'en') */
export function getLang() {
  return localStorage.getItem(STORAGE_KEY) || 'bn';
}

/** Set language and persist preference */
export function setLang(lang) {
  localStorage.setItem(STORAGE_KEY, lang);
  document.documentElement.lang = lang;
}

/** Translate a key — returns Bangla or English text based on current language */
export function t(key, fallback) {
  const lang = getLang();
  return TRANSLATIONS[lang]?.[key] ?? fallback ?? key;
}

/** Set up initial HTML lang attribute on load */
export function initLang() {
  const lang = getLang();
  document.documentElement.lang = lang;
}

/** Fire an event that other modules can listen to when language changes */
const LANG_CHANGE_EVENT = 'languagechange';

export function dispatchLangChange() {
  window.dispatchEvent(new CustomEvent(LANG_CHANGE_EVENT, { detail: { lang: getLang() } }));
}

/** Listen for language changes */
export function onLangChange(callback) {
  window.addEventListener(LANG_CHANGE_EVENT, (e) => {
    callback(e.detail.lang);
  });
}

/** Translate all elements with `data-i18n` attribute on the current page */
export function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const attr = el.getAttribute('data-i18n-attr'); // optional: 'placeholder', 'value', 'title'
    const text = t(key, key);
    if (attr) {
      el.setAttribute(attr, text);
    } else {
      el.textContent = text;
    }
  });
}

/** Switch language, persist, update DOM, and notify listeners */
export function switchLang(lang) {
  if (lang === getLang()) return;
  setLang(lang);
  translatePage();
  dispatchLangChange();
}
