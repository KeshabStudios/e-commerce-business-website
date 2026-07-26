/**
 * এম্পটি স্টেট ইলাস্ট্রেশন ইউটিলিটি
 * খালি কার্ট, প্রোডাক্ট না পাওয়া ইত্যাদির জন্য সুন্দর ভিজুয়াল
 * কোনো এক্সটার্নাল ইমেজ লাগে না — ইনলাইন SVG
 */

const ILLUSTRATIONS = {
    emptyCart: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180" fill="none">
            <circle cx="100" cy="80" r="60" fill="#f8e8e8" opacity="0.5"/>
            <rect x="55" y="50" width="90" height="65" rx="10" fill="#800000" opacity="0.15" stroke="#800000" stroke-width="1.5" stroke-dasharray="4 3"/>
            <path d="M65 60 L60 95 L140 95 L135 60 Z" fill="white" stroke="#800000" stroke-width="1.5" opacity="0.6"/>
            <path d="M75 55 L80 45 L120 45 L125 55" stroke="#800000" stroke-width="2" fill="none" stroke-linecap="round"/>
            <circle cx="80" cy="105" r="8" fill="#800000" opacity="0.2"/>
            <circle cx="120" cy="105" r="8" fill="#800000" opacity="0.2"/>
            <circle cx="80" cy="105" r="4" fill="#800000" opacity="0.4"/>
            <circle cx="120" cy="105" r="4" fill="#800000" opacity="0.4"/>
            <path d="M88 78 L100 88 L112 78" stroke="#800000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>
            <path d="M95 88 L100 93 L105 88" stroke="#800000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.4"/>
            <!-- ফ্লোটিং এলিমেন্টস -->
            <circle cx="35" cy="60" r="4" fill="#d4af37" opacity="0.4"/>
            <circle cx="165" cy="45" r="3" fill="#d4af37" opacity="0.3"/>
            <circle cx="40" cy="100" r="2.5" fill="#d4af37" opacity="0.35"/>
            <circle cx="160" cy="110" r="3.5" fill="#d4af37" opacity="0.3"/>
        </svg>
    `,

    emptyProducts: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180" fill="none">
            <circle cx="100" cy="85" r="60" fill="#f8e8e8" opacity="0.5"/>
            <!-- সার্চ বক্স -->
            <rect x="50" y="50" width="100" height="35" rx="17.5" fill="white" stroke="#800000" stroke-width="1.5" opacity="0.3"/>
            <circle cx="135" cy="67" r="8" stroke="#800000" stroke-width="2" fill="none" opacity="0.4"/>
            <path d="M141 73 L146 78" stroke="#800000" stroke-width="2.5" stroke-linecap="round" opacity="0.4"/>
            <!-- প্রোডাক্ট বক্স -->
            <rect x="55" y="100" width="90" height="55" rx="8" fill="white" stroke="#800000" stroke-width="1.2" opacity="0.15" stroke-dasharray="4 3"/>
            <rect x="65" y="108" width="70" height="8" rx="4" fill="#800000" opacity="0.1"/>
            <rect x="65" y="122" width="50" height="6" rx="3" fill="#800000" opacity="0.07"/>
            <rect x="65" y="134" width="35" height="8" rx="4" fill="#800000" opacity="0.12"/>
            <!-- প্রশ্নবোধক চিহ্ন -->
            <text x="100" y="85" text-anchor="middle" font-size="30" fill="#800000" opacity="0.15" font-weight="bold">?</text>
            <!-- ফ্লোটিং এলিমেন্টস -->
            <circle cx="30" cy="55" r="3.5" fill="#d4af37" opacity="0.3"/>
            <circle cx="170" cy="65" r="2.5" fill="#d4af37" opacity="0.25"/>
            <circle cx="35" cy="110" r="3" fill="#d4af37" opacity="0.3"/>
            <circle cx="165" cy="100" r="4" fill="#d4af37" opacity="0.2"/>
        </svg>
    `,

    emptyOrder: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180" fill="none">
            <circle cx="100" cy="85" r="60" fill="#f8e8e8" opacity="0.5"/>
            <!-- গিফট বক্স -->
            <rect x="60" y="60" width="80" height="55" rx="6" fill="white" stroke="#800000" stroke-width="1.5" opacity="0.2"/>
            <rect x="60" y="60" width="80" height="15" rx="6" fill="#800000" opacity="0.08"/>
            <path d="M100 60 L100 115" stroke="#800000" stroke-width="1.5" opacity="0.15"/>
            <path d="M60 90 L140 90" stroke="#800000" stroke-width="1.5" opacity="0.08"/>
            <!-- ফিতে -->
            <path d="M75 50 C85 40, 95 55, 100 60" stroke="#800000" stroke-width="2" fill="none" opacity="0.3" stroke-linecap="round"/>
            <path d="M125 50 C115 40, 105 55, 100 60" stroke="#800000" stroke-width="2" fill="none" opacity="0.3" stroke-linecap="round"/>
            <!-- তারা -->
            <text x="100" y="130" text-anchor="middle" font-size="14" fill="#d4af37" opacity="0.5">✦ ✦ ✦</text>
            <circle cx="35" cy="65" r="3" fill="#d4af37" opacity="0.3"/>
            <circle cx="165" cy="55" r="4" fill="#d4af37" opacity="0.25"/>
            <circle cx="165" cy="105" r="2.5" fill="#d4af37" opacity="0.3"/>
            <circle cx="35" cy="100" r="3.5" fill="#d4af37" opacity="0.25"/>
        </svg>
    `,

    notFound: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180" fill="none">
            <circle cx="100" cy="85" r="60" fill="#f8e8e8" opacity="0.5"/>
            <circle cx="100" cy="80" r="30" fill="white" stroke="#800000" stroke-width="1.5" opacity="0.3"/>
            <circle cx="100" cy="80" r="22" fill="white" stroke="#800000" stroke-width="1" opacity="0.2"/>
            <path d="M88 72 L95 80" stroke="#800000" stroke-width="2.5" stroke-linecap="round" opacity="0.4"/>
            <path d="M112 72 L105 80" stroke="#800000" stroke-width="2.5" stroke-linecap="round" opacity="0.4"/>
            <path d="M90 92 Q100 100, 110 92" stroke="#800000" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.3"/>
            <circle cx="100" cy="80" r="45" stroke="#d4af37" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.3" fill="none"/>
            <text x="100" y="135" text-anchor="middle" font-size="12" fill="#800000" opacity="0.3">404</text>
            <circle cx="40" cy="50" r="3" fill="#d4af37" opacity="0.3"/>
            <circle cx="160" cy="50" r="2.5" fill="#d4af37" opacity="0.25"/>
            <circle cx="40" cy="115" r="3.5" fill="#d4af37" opacity="0.2"/>
            <circle cx="160" cy="115" r="3" fill="#d4af37" opacity="0.3"/>
        </svg>
    `
};

/**
 * তৈরি করে একটি এম্পটি স্টেট HTML এলিমেন্ট
 * @param {string} type - 'emptyCart' | 'emptyProducts' | 'emptyOrder' | 'notFound'
 * @param {string} title - মূল টেক্সট
 * @param {string} subtitle - ছোট টেক্সট (optional)
 * @param {string} ctaText - বাটনের টেক্সট (optional)
 * @param {string} ctaLink - বাটনের লিংক (optional)
 * @returns {string} HTML স্ট্রিং
 */
export function createEmptyState(type = 'emptyCart', options = {}) {
    const {
        title = '',
        subtitle = '',
        ctaText = '',
        ctaLink = '',
        onCtaClick = null,
    } = options;

    const svg = ILLUSTRATIONS[type] || ILLUSTRATIONS.emptyCart;

    const ctaHtml = ctaText && (ctaLink || onCtaClick)
        ? `<a href="${ctaLink || '#'}" class="empty-state-btn" ${onCtaClick ? `onclick="${onCtaClick}; return false;"` : ''}>
            ${ctaText}
           </a>`
        : '';

    return `
        <div class="empty-state">
            <div class="empty-state-illustration">${svg}</div>
            ${title ? `<h3 class="empty-state-title">${title}</h3>` : ''}
            ${subtitle ? `<p class="empty-state-subtitle">${subtitle}</p>` : ''}
            ${ctaHtml}
        </div>
    `;
}

/**
 * স্টাইল ইনজেক্ট করা — একবারই হবে
 */
export function injectEmptyStateStyles() {
    if (document.getElementById('empty-state-styles')) return;

    const style = document.createElement('style');
    style.id = 'empty-state-styles';
    style.textContent = `
        .empty-state {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
            text-align: center;
            animation: fadeInUp 0.5s ease;
        }

        .empty-state-illustration {
            width: 200px;
            height: 180px;
            margin-bottom: 10px;
        }

        .empty-state-illustration svg {
            width: 100%;
            height: 100%;
        }

        .empty-state-title {
            font-size: 1.4rem;
            font-weight: 700;
            color: #333;
            margin: 8px 0 6px;
        }

        .empty-state-subtitle {
            font-size: 0.95rem;
            color: #888;
            margin: 0 0 20px;
            max-width: 300px;
            line-height: 1.5;
        }

        .empty-state-btn {
            display: inline-block;
            padding: 12px 30px;
            background: var(--primary-color, #800000);
            color: white;
            border-radius: 50px;
            font-weight: 700;
            font-size: 1rem;
            text-decoration: none;
            transition: all 0.3s ease;
            box-shadow: 0 8px 20px rgba(128, 0, 0, 0.2);
        }

        .empty-state-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 30px rgba(128, 0, 0, 0.3);
            background: #600000;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}
