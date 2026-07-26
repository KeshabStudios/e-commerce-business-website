/**
 * ইমেজ হেল্পার — লেজি লোডিং + ফলব্যাক ইমেজ
 * 
 * ব্যবহার:
 *   import { img } from './utils/image-helper.js';
 *   <img ${img(src, alt, 'product-card')}>
 */

const FALLBACK_IMAGE = '/assets/placeholder-product.jpg';

/**
 * একটি <img> ট্যাগের অ্যাট্রিবিউট স্ট্রিং রিটার্ন করে
 * @param {string} src - ইমেজ URL
 * @param {string} alt - অল্টারনেটিভ টেক্সট
 * @param {string} className - ঐচ্ছিক CSS ক্লাস
 * @returns {string} img ট্যাগের জন্য অ্যাট্রিবিউট স্ট্রিং
 */
export function imgAttr(src, alt = '', className = '') {
    const safeSrc = src || FALLBACK_IMAGE;
    const cls = className ? ` class="${className}"` : '';
    return `src="${safeSrc}" alt="${alt}" loading="lazy"${cls} onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';"`;
}

/**
 * সম্পূর্ণ <img> এলিমেন্ট স্ট্রিং রিটার্ন করে
 * @param {string} src - ইমেজ URL
 * @param {string} alt - অল্টারনেটিভ টেক্সট
 * @param {string} className - ঐচ্ছিক CSS ক্লাস
 * @returns {string} সম্পূর্ণ img HTML ট্যাগ
 */
export function img(src, alt = '', className = '') {
    return `<img ${imgAttr(src, alt, className)}>`;
}

/**
 * ব্রাউজারে ইমেজ লোডিং এরর হ্যান্ডলার সেটআপ করে
 * পেজ লোড হওয়ার পর একবার কল করলেই সব existing img এর জন্য কাজ করবে
 */
export function setupGlobalFallback() {
    document.addEventListener('error', (e) => {
        const target = e.target;
        if (target.tagName === 'IMG' && !target.hasAttribute('data-fallback-handled')) {
            target.setAttribute('data-fallback-handled', 'true');
            target.src = FALLBACK_IMAGE;
        }
    }, true);
}
