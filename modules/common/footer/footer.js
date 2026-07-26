/**
 * Footer ডাইনামিক লোডার
 * navbar-এর মতোই footer HTML inject করে
 */

export async function loadFooter() {
    const footerContainer = document.querySelector('.site-footer');
    if (!footerContainer) return;

    // HTML বিল্ড করা
    footerContainer.innerHTML = `
        <div class="footer-container">
            <!-- 1. Brand Info -->
            <div class="footer-col brand-col">
                <img id="f-logo-img" src="" alt="Logo" style="display:none; max-height:70px; margin-bottom:15px;">
                <h2 id="f-name" class="footer-logo">Loading...</h2>
                <p id="f-desc" class="footer-desc">...</p>
                
                <div class="social-icons">
                    <a href="#" id="f-fb" target="_blank" class="social-btn fb">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook">
                    </a>
                    <a href="#" id="f-insta" target="_blank" class="social-btn insta">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram">
                    </a>
                    <a href="#" id="f-wa" target="_blank" class="social-btn wa">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp">
                    </a>
                </div>
            </div>

            <!-- 2. Quick Links -->
            <div class="footer-col">
                <h4 data-i18n="quickLinks">Quick Links</h4>
                <ul class="footer-links">
                    <li><a href="index.html" data-i18n="home">Home</a></li>
                    <li><a href="shop.html" data-i18n="collection">Collection</a></li>
                    <li><a href="admin.html" data-i18n="adminLogin">Admin Login</a></li>
                </ul>
            </div>

            <!-- 3. Contact Us -->
            <div class="footer-col">
                <h4 data-i18n="contactUs">Contact Us</h4>
                <div class="contact-info">
                    <a href="#" id="f-phone-link" class="footer-contact-link">
                        <span id="f-phone">📞 Loading...</span>
                    </a>
                    <a href="#" id="f-email-link" class="footer-contact-link">
                        <span id="f-email">✉️ Loading...</span>
                    </a>
                    <p id="f-address">📍 ...</p>
                </div>
            </div>
        </div>

        <!-- Copyright -->
        <div class="footer-bottom">
            <p>&copy; <span id="year">2025</span> <span id="f-copyright-name">Loading...</span> | <span data-i18n="allRightsReserved">All Rights Reserved</span></p>
        </div>
    `;

    // বছর আপডেট
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.innerText = new Date().getFullYear();
}

// অটো লোড — পেজে ইম্পোর্ট করলেই চলবে
loadFooter();
