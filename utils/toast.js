/**
 * Toast নোটিফিকেশন সিস্টেম
 * alert() ও confirm() এর আধুনিক বিকল্প
 */

const TOAST_TYPES = {
    success: { bg: '#2ecc71', icon: '✅' },
    error: { bg: '#e74c3c', icon: '❌' },
    warning: { bg: '#f39c12', icon: '⚠️' },
    info: { bg: '#3498db', icon: 'ℹ️' },
};

let toastId = 0;

export function showToast(message, type = 'info', duration = 3500) {
    const config = TOAST_TYPES[type] || TOAST_TYPES.info;

    // টোস্ট কন্টেইনার আগে থেকে না থাকলে তৈরি করা
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 99999;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 380px;
            width: calc(100% - 40px);
            pointer-events: none;
        `;
        document.body.appendChild(container);
    }

    const id = ++toastId;

    // টোস্ট এলিমেন্ট তৈরি
    const toast = document.createElement('div');
    toast.id = `toast-${id}`;
    toast.style.cssText = `
        pointer-events: auto;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 20px;
        background: ${config.bg};
        color: white;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.15);
        font-family: 'Hind Siliguri', sans-serif;
        font-size: 0.95rem;
        font-weight: 500;
        line-height: 1.4;
        transform: translateX(120%);
        opacity: 0;
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease;
        cursor: pointer;
        position: relative;
        min-width: 280px;
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255,255,255,0.15);
    `;

    // কনফার্মেশন টোস্টের জন্য বাটন (ঐচ্ছিক)
    const contentSpan = document.createElement('span');
    contentSpan.style.flex = '1';
    contentSpan.innerHTML = `${config.icon} ${message}`;
    toast.appendChild(contentSpan);

    // ক্লোজ বাটন
    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '✕';
    closeBtn.style.cssText = `
        font-size: 0.8rem;
        opacity: 0.7;
        transition: opacity 0.2s;
        flex-shrink: 0;
        padding: 2px;
    `;
    toast.appendChild(closeBtn);

    // ক্লিক করলে টোস্ট বন্ধ
    toast.addEventListener('click', () => dismissToast(id));

    container.appendChild(toast);

    // এনিমেশন: স্লাইড ইন
    requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
    });

    // অটো ডিসমিস
    const timer = setTimeout(() => dismissToast(id), duration);

    // টোস্ট অবজেক্টে টাইমার সংরক্ষণ
    toast.dataset.timer = timer;

    return id;
}

export function dismissToast(id) {
    const toast = document.getElementById(`toast-${id}`);
    if (!toast) return;

    // টাইমার ক্লিয়ার
    if (toast.dataset.timer) {
        clearTimeout(Number(toast.dataset.timer));
    }

    // আউট এনিমেশন
    toast.style.transform = 'translateX(120%)';
    toast.style.opacity = '0';

    // রিমুভ
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
        // কন্টেইনার খালি থাকলে রিমুভ
        const container = document.getElementById('toast-container');
        if (container && container.children.length === 0) {
            container.remove();
        }
    }, 400);
}

/**
 * কনফার্মেশন টোস্ট — ইউজারকে হ্যাঁ/না জিজ্ঞেস করার জন্য
 * alert/confirm এর পরিবর্তে ব্যবহার করুন
 * @param {string} message - প্রশ্ন
 * @param {object} options - { confirmText, cancelText, onConfirm, onCancel }
 */
export function showConfirmToast(message, options = {}) {
    const {
        confirmText = 'হ্যাঁ',
        cancelText = 'না',
        onConfirm = () => {},
        onCancel = () => {},
    } = options;

    // কন্টেইনার চেক
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 99999;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 380px;
            width: calc(100% - 40px);
            pointer-events: none;
        `;
        document.body.appendChild(container);
    }

    const id = ++toastId;

    const toast = document.createElement('div');
    toast.id = `toast-${id}`;
    toast.style.cssText = `
        pointer-events: auto;
        padding: 20px;
        background: white;
        color: #333;
        border-radius: 16px;
        box-shadow: 0 15px 50px rgba(0,0,0,0.2);
        font-family: 'Hind Siliguri', sans-serif;
        font-size: 0.95rem;
        line-height: 1.5;
        transform: translateX(120%);
        opacity: 0;
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease;
        cursor: default;
        border-left: 5px solid var(--primary-color, #800000);
        min-width: 300px;
    `;

    toast.innerHTML = `
        <div style="margin-bottom: 16px; font-weight: 500;">${message}</div>
        <div style="display: flex; gap: 10px; justify-content: flex-end;">
            <button class="toast-btn toast-btn-cancel" style="
                padding: 8px 20px;
                border: 1.5px solid #ddd;
                background: white;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                font-size: 0.9rem;
                transition: 0.2s;
                color: #666;
            ">${cancelText}</button>
            <button class="toast-btn toast-btn-confirm" style="
                padding: 8px 20px;
                border: none;
                background: var(--primary-color, #800000);
                color: white;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                font-size: 0.9rem;
                transition: 0.2s;
            ">${confirmText}</button>
        </div>
    `;

    container.appendChild(toast);

    // এনিমেশন
    requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
    });

    // বাটন ইভেন্ট
    const confirmBtn = toast.querySelector('.toast-btn-confirm');
    const cancelBtn = toast.querySelector('.toast-btn-cancel');

    const dismiss = () => {
        toast.style.transform = 'translateX(120%)';
        toast.style.opacity = '0';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
            const container = document.getElementById('toast-container');
            if (container && container.children.length === 0) {
                container.remove();
            }
        }, 400);
    };

    confirmBtn.addEventListener('click', () => {
        dismiss();
        onConfirm();
    });

    cancelBtn.addEventListener('click', () => {
        dismiss();
        onCancel();
    });

    return id;
}
