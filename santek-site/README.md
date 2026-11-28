# SANTEK — Water Treatment & Filtration Website

A responsive, fast-loading, single-page static website for **SANTEK**, built with semantic HTML5, CSS3 variables, and vanilla JavaScript. Every path is relative (`assets/logo.png`, `styles.css`, `script.js`), so it works cleanly on GitHub Pages sub-paths (`https://USERNAME.github.io/santek-website/`), custom domains, or any standard static host without a build step.

---

## 1. Where to Change Business Details

Open `script.js` and edit the `BUSINESS_CONFIG` object at the very top of the file:

- `phone` (`[YOUR PHONE]`)
- `email` (`[YOUR EMAIL]`)
- `address` (`[YOUR ADDRESS]`)
- `whatsappNumber` (`[YOUR WHATSAPP NUMBER]` — digits with country code, no `+` needed for `wa.me`)
- `websiteUrl` (`[YOUR WEBSITE URL]`)
- `workingHours` (`[YOUR WORKING HOURS]`)
- `mapEmbedUrl` (optional Google Maps `https://www.google.com/maps/embed?...` URL)
- `formEndpoint` (your Formspree HTTPS endpoint, e.g. `https://formspree.io/f/abcd1234`)

Also update `[YOUR WEBSITE URL]`, `[YOUR PHONE]`, `[YOUR EMAIL]`, and `[YOUR ADDRESS]` inside `index.html` (canonical link, Open Graph tags, and JSON-LD structured data), `robots.txt`, and `sitemap.xml`.

---

## 2. How to Add, Edit, or Remove Products

All product categories and variants live in the `PRODUCT_CATALOG` array in `script.js`.

- **Expandable category**: Add or modify entries inside `variants: [ ... ]`.
- **Single product card**: Omit `variants` and provide `enquiryName`.
- Both the product grid and the contact form's **Product of interest** dropdown update automatically from `PRODUCT_CATALOG`.

---

## 3. Logo, Images & Optimization

Place your images in the relative `assets/` directory:

- **Logo**: `assets/logo.png` (until added, the site falls back cleanly to spaced serif `SANTEK` text)
- **Social share image**: `assets/og-image.jpg` (recommended `1200x630`)
- **Product images**: `assets/products/...` (for example `assets/products/frp-844.jpg`, `assets/products/mpv-25nb.jpg`)

**Image optimization tip**: Compress all images to **WebP or optimized JPG under ~200 KB each** so your repository stays lightweight and page loads remain fast.

---

## 4. Connecting the Contact Form

Because GitHub Pages serves static files only:

1. Create a free form endpoint at **Formspree** (`https://formspree.io`) or **EmailJS**.
2. Paste your public Formspree endpoint URL into `BUSINESS_CONFIG.formEndpoint` in `script.js` (replacing `[YOUR_FORMSPREE_ID]`).
3. If `formEndpoint` still contains `[YOUR_...]` or is left empty, the form safely falls back to opening a pre-filled `mailto:` email draft.
4. For production spam defense, enable **Cloudflare Turnstile** or **reCAPTCHA** in your Formspree dashboard. Never store private API keys or secrets in a public repository.

---

## 5. Security Headers on GitHub Pages

GitHub Pages does not allow custom HTTP response headers directly. To keep the site protected:

- `index.html` and `404.html` include a `<meta http-equiv="Content-Security-Policy">` tag and `<meta name="referrer" content="strict-origin-when-cross-origin">`.
- If you connect a custom domain and put **Cloudflare (free plan)** in front of GitHub Pages, you can add full HTTP response headers via Cloudflare Transform Rules:
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY` (or `Content-Security-Policy: frame-ancestors 'none'`)
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

---

## 6. Deploy to GitHub Pages (Step-by-Step)

1. Create a GitHub account and create a new repository (for example `santek-website`).
2. Upload all files inside this folder (`index.html`, `styles.css`, `script.js`, `404.html`, `.nojekyll`, `CNAME`, `robots.txt`, `sitemap.xml`, `README.md`, and `assets/`) to the repository's `main` branch root.
   - *Note*: Delete `CNAME` if you are **not** using a custom domain yet, or replace `[YOUR CUSTOM DOMAIN]` with your domain name.
3. In GitHub, go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, and click **Save**.
4. Wait a few minutes; your site will appear at `https://USERNAME.github.io/REPOSITORY/`.
5. Turn on **Enforce HTTPS** in the GitHub Pages settings.
6. *(Optional custom domain)* Add your domain in **Settings → Pages**, create the DNS records at your domain registrar (`A` records pointing to GitHub Pages IPs or a `CNAME` pointing to `USERNAME.github.io`), and place your domain name inside the `CNAME` file.
7. After going live: replace `[YOUR WEBSITE URL]` in `index.html` (canonical, Open Graph, JSON-LD), `robots.txt`, and `sitemap.xml`, then submit `sitemap.xml` in **Google Search Console**.

---

## 7. Pre-Launch Checklist

- [ ] Replace all `[YOUR ...]` placeholders in `script.js`, `index.html`, `robots.txt`, and `sitemap.xml`
- [ ] Add optimized `assets/logo.png`, `assets/og-image.jpg`, and `assets/products/*.jpg` (< 200 KB each)
- [ ] Connect Formspree endpoint in `script.js` and test a quote submission
- [ ] Enable **Enforce HTTPS** on GitHub Pages
- [ ] Verify site in **Google Search Console** and submit `sitemap.xml`
- [ ] Create/update **Google Business Profile** with your website link
