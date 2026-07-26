# Tech Stack

- **Vanilla HTML/CSS/JS** — This is NOT a React or framework-based app. All pages are plain `.html` files with vanilla JavaScript (ES Modules).
- **Firebase v10.7.1** (CDN via `https://www.gstatic.com/firebasejs/10.7.1/`) — Used for authentication (`firebase-auth`), Firestore database (`firebase-firestore`), and file storage (`firebase-storage`). Firebase is loaded as ES module imports directly in the browser — no bundler, no npm.
- **imgBB API** — Used for image uploads. Upload logic lives in `utils/image-uploader.js`, config in `config/imgbb-config.js`.
- **ES Modules (`type="module"`)** — JavaScript modules use `import`/`export` syntax and are loaded via `<script type="module">` in HTML files.
- **CSS Custom Properties (variables)** — All theme colors, fonts, spacing, and shadows are defined in `styles/variables.css` using `:root` custom properties. Always reference these variables instead of hardcoding values.
- **Service Worker** — `sw.js` provides PWA offline support.
- **Modular Architecture** — Code is organized into `modules/` by domain (`admin/`, `client/`, `common/`), with each module containing co-located `.html`, `.css`, and `.js` files. Shared utilities live in `utils/`, global config in `config/`.
- **Bengali (bn) language** — The app UI and code comments are primarily in Bengali.
- **No npm, no bundler, no build step** — Everything runs directly in the browser from source files.

# Rules & Conventions

## Styling
- Always use **CSS custom properties** from `styles/variables.css` for colors, fonts, spacing, and shadows. Do not hardcode color values.
- Use existing CSS class patterns from `styles/main.css` and module-specific CSS files when adding new UI. Keep additional CSS in the relevant module's CSS file.
- Responsive design should be handled with plain CSS media queries.

## JavaScript
- Use **ES Modules** (`import`/`export`) consistently. Never use CommonJS (`require`).
- Keep page-specific logic in `modules/<domain>/<page>/<page>.js` and shared logic in `utils/`.
- All Firebase reads/writes go through `utils/db-handler.js` (for the Realtime Database style) or direct Firestore calls via `config/firebase-config.js` exports.
- Auth logic (login, logout, state monitoring) uses the exports from `config/firebase-config.js` only.

## i18n — Language Switching (বাংলা / English)
- All user-facing text is translatable via `utils/i18n.js`. The system supports **Bangla (`bn`)** and **English (`en`)**.
- Add new translations as key-value pairs in the `TRANSLATIONS.bn` and `TRANSLATIONS.en` objects in `utils/i18n.js`.
- **In HTML**: use `data-i18n="key"` attribute on any element whose text content should be translated, and `data-i18n-attr="placeholder"` for attribute translation.
- **In JS**: import `{ t, getLang, switchLang, translatePage, onLangChange }` from `utils/i18n.js`. Call `t('key')` to get the translated string, and `translatePage()` to re-translate all `data-i18n` elements on the page.
- Language preference is persisted in `localStorage` under `preferred_lang`.
- The language switcher button is in the navbar (`modules/common/navbar/navbar.js`). It toggles between বাংলা and English.
- When adding new text to any page, add a corresponding key in `utils/i18n.js` and use `data-i18n` or `t()`.

## Pages & Navigation
- Each top-level page is an `.html` file in the project root (e.g., `index.html`, `shop.html`, `cart.html`, `admin.html`, `dashboard.html`).
- Page-specific module JS is loaded via `<script type="module">` at the bottom of each HTML file.
- Shared components (navbar, footer) are loaded dynamically via JS import and injected into the DOM.

## Adding New Features
- When adding a new page: create the `.html` file in the root, then create a corresponding module folder under `modules/<domain>/<page>/` with co-located `.html`, `.css`, and `.js` files.
- When adding a new utility: place it in `utils/` as an ES module.
- When adding a new config: place it in `config/` as an ES module.

## Images & Assets
- For image uploads, always use `utils/image-uploader.js` which uploads via imgBB.
- Static assets (logos, placeholders) go in `assets/`.
- Use the `assets/default-logo.png` and `assets/placeholder-product.jpg` as fallback images where needed.
