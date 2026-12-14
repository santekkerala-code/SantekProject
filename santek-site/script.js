'use strict';

/* ==========================================================================
   1. BUSINESS CONFIGURATION (Edit your details once right here)
   ========================================================================== */
const BUSINESS_CONFIG = {
  brandName: 'santek',
  phone: '+91 8111902730, +91 8138048474',
  email: 'santekkerala@gmail.com',
  address: 'UNITECH WATER TREATMENT TECHNOLOGY, KARUNAGAPPALLY',
  whatsappNumber: '+91 8111902730',
  websiteUrl: 'https://santekkerala.in',
  workingHours: 'Mon-Sat 9:00 AM - 6:00 PM',
  locationUrl: 'https://maps.app.goo.gl/E7FBazPSLMcEKxsS6',
  // Google Maps embed URL centered on the Karunagappally location
  mapEmbedUrl:
    'https://maps.google.com/maps?q=UNITECH+WATER+TREATMENT+TECHNOLOGY,+KARUNAGAPPALLY&t=&z=15&ie=UTF8&iwloc=&output=embed',
  // Default Formspree endpoint placeholder. Replace [YOUR_FORMSPREE_ID] with your Formspree ID,
  // or leave as-is to fall back automatically to a pre-filled mailto: email draft.
  formEndpoint: 'https://formspree.io/f/[YOUR_FORMSPREE_ID]',
};

/* ==========================================================================
   2. PRODUCT CATALOGUE DATA (Add, edit, or remove products here)
   ========================================================================== */
const PRODUCT_CATALOG = [
  {
    id: 'iron-removal-media',
    title: 'IRON REMOVAL MEDIA',
    filterGroup: 'media-cartridges',
    iconType: 'iron',
    image: 'assets/aistudio/iron_removal_fc1f150d.png',
    imageFit: 'cover',
    imagePosition: 'bottom',
    imageBleed: true,
    alt: 'SANTEK Kerala iron removal media 25 kg bag for water iron content removal',
    shortDescription:
      'Specialized catalytic filtration media for water iron content removal in Kerala borewell and open-well water.',
    enquiryName: 'Iron Removal Media',
  },
  {
    id: 'frp-vessels',
    title: 'FRP VESSELS',
    filterGroup: 'vessels-valves',
    iconType: 'frp',
    image: 'assets/aistudio/VESSELS_IMG_c10d5d50.png',
    imageFit: 'contain',
    alt: 'Best FRP pressure vessels in Kerala sizes 844 to 4872 by SANTEK',
    shortDescription:
      'Best FRP vessels in Kerala (sizes 844 to 4872)—corrosion-resistant fiberglass pressure tanks built for hard water, sediment filtration, commercial RO plants, and industrial RO skids.',
    variants: [
      {
        id: 'frp-844',
        label: '844',
        enquiryName: 'FRP Vessel 844',
        description: 'Compact FRP pressure vessel suited for point-of-entry home and light-duty filter stages.',
        image: 'assets/aistudio/844_39985261.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 844 water treatment pressure tank',
      },
      {
        id: 'frp-1054',
        label: '1054',
        enquiryName: 'FRP Vessel 1054',
        description: 'Versatile FRP vessel sized for residential water softeners, carbon beds, and sediment systems.',
        image: 'assets/aistudio/1054_7f2420d8.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1054 pressure vessel',
      },
      {
        id: 'frp-1248',
        label: '1248',
        enquiryName: 'FRP Vessel 1248',
        description: 'Mid-capacity FRP tank designed for small commercial buildings and multi-unit properties.',
        image: 'assets/aistudio/1248_7bf398c5.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1248 filtration tank',
      },
      {
        id: 'frp-1354',
        label: '1354',
        enquiryName: 'FRP Vessel 1354',
        description: 'High-volume FRP vessel for commercial softening, iron removal, and carbon filtration setups.',
        image: 'assets/aistudio/1354_0d251430.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1354 water treatment tank',
      },
      {
        id: 'frp-1465',
        label: '1465',
        enquiryName: 'FRP Vessel 1465',
        description: 'Heavy-duty FRP pressure vessel engineered for industrial pre-treatment and RO plant skids.',
        image: 'assets/aistudio/1465_812d743a.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1465 industrial filter vessel',
      },
      {
        id: 'frp-1665',
        label: '1665',
        enquiryName: 'FRP Vessel 1665',
        description: 'Large-format FRP vessel supporting higher media volumes in commercial and industrial plants.',
        image: 'assets/aistudio/1665_6b244ef5.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1665 heavy-duty pressure vessel',
      },
      {
        id: 'frp-1865',
        label: '1865',
        enquiryName: 'FRP Vessel 1865',
        description: 'High-capacity 18" x 65" FRP pressure vessel suited for commercial filtration, iron removal, and softener plants.',
        image: 'assets/aistudio/1865_732b360f.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 1865 commercial pressure tank',
      },
      {
        id: 'frp-2162',
        label: '2162',
        enquiryName: 'FRP Vessel 2162',
        description: '21" x 62" commercial FRP tank engineered for continuous higher-flow multi-stage pre-treatment.',
        image: 'assets/aistudio/2162_d3d6ffaa.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 2162 industrial filtration tank',
      },
      {
        id: 'frp-2472',
        label: '2472',
        enquiryName: 'FRP Vessel 2472',
        description: '24" x 72" industrial FRP pressure vessel built for large media beds and high-throughput RO pre-treatment.',
        image: 'assets/aistudio/2472_69faeb7f.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 2472 industrial pressure vessel',
      },
      {
        id: 'frp-3072',
        label: '3072',
        enquiryName: 'FRP Vessel 3072',
        description: 'Heavy-duty 30" x 72" FRP vessel designed for municipal, institutional, and industrial water treatment skids.',
        image: 'assets/aistudio/3072_315db2c3.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 3072 heavy-duty pressure vessel',
      },
      {
        id: 'frp-3672',
        label: '3672',
        enquiryName: 'FRP Vessel 3672',
        description: 'Large-volume 36" x 72" FRP pressure tank for high-flow sand, carbon, and iron filtration plants.',
        image: 'assets/aistudio/3672_a051df3d.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 3672 large-volume filtration vessel',
      },
      {
        id: 'frp-4272',
        label: '4272',
        enquiryName: 'FRP Vessel 4272',
        description: 'Extra-large 42" x 72" industrial FRP vessel engineered for high-capacity process water and plant installations.',
        image: 'assets/aistudio/4272_adfabe36.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 4272 industrial water treatment tank',
      },
      {
        id: 'frp-4872',
        label: '4872',
        enquiryName: 'FRP Vessel 4872',
        description: '48" x 72" flagship industrial FRP pressure vessel built for maximum media capacity and peak plant flow rates.',
        image: 'assets/aistudio/4872_166fb9cf.png',
        imageFit: 'contain',
        alt: 'santek FRP Vessel 4872 high-capacity pressure vessel',
      },
    ],
  },
  {
    id: 'multiport-valves',
    title: 'MULTIPORT VALVES',
    filterGroup: 'vessels-valves',
    iconType: 'valve',
    image: 'assets/aistudio/mpvs_photo_e8b1770a.png',
    imageFit: 'contain',
    alt: 'SANTEK multiport valves MPV 25 NB and 40 NB for FRP filter and softener vessels in Kerala',
    shortDescription:
      'Precision manual multiport valves (MPV 25 NB & 40 NB) for smooth service, backwash, rinse, and regeneration cycles.',
    variants: [
      {
        id: 'mpv-25nb',
        label: '25 NB',
        enquiryName: 'Multiport Valve 25 NB',
        description: '25 NB filter multiport valve for standard residential and light commercial FRP vessels.',
        image: 'assets/aistudio/MPV_25_85d01728.png',
        imageFit: 'contain',
        alt: 'santek Multiport Valve 25 NB for filter vessels',
      },
      {
        id: 'mpv-40nb',
        label: '40 NB',
        enquiryName: 'Multiport Valve 40 NB',
        description: '40 NB filter multiport valve built for higher flow commercial and industrial filtration lines.',
        image: 'assets/aistudio/MPV_40_948dcf06.png',
        imageFit: 'contain',
        alt: 'santek Multiport Valve 40 NB for industrial filter vessels',
      },
      {
        id: 'mpv-25nb-softener',
        label: '25 NB SOFTENER',
        enquiryName: 'Multiport Valve 25 NB Softener',
        description: '25 NB softener multiport valve with dedicated brine draw and regeneration positions.',
        image: 'assets/aistudio/MPV_25_SOFTENER_be60eb68.png',
        imageFit: 'contain',
        alt: 'santek 25 NB Softener Multiport Valve',
      },
      {
        id: 'mpv-40nb-softener',
        label: '40 NB SOFTENER',
        enquiryName: 'Multiport Valve 40 NB Softener',
        description: '40 NB softener multiport valve designed for larger resin beds and commercial softening.',
        image: 'assets/aistudio/MPV_40_SOFTENER_0652ea2f.png',
        imageFit: 'contain',
        alt: 'santek 40 NB Softener Multiport Valve',
      },
      {
        id: 'mpv-40nb-high-flow',
        label: '40 NB HIGH FLOW',
        enquiryName: 'Multiport Valve 40 NB High Flow',
        description: 'High-flow 40 NB multiport valve engineered to minimize pressure drop on demanding plants.',
        image: 'assets/aistudio/MPV_40_HIGH_FLOW_13bc3f19.png',
        imageFit: 'contain',
        alt: 'santek 40 NB High Flow Multiport Valve',
      },
    ],
  },
  {
    id: 'carbon-1050-iv',
    title: 'CARBON 1050 IV',
    filterGroup: 'media-cartridges',
    iconType: 'carbon',
    image: 'assets/aistudio/carbon_739e2b26.png',
    imageFit: 'cover',
    imagePosition: 'bottom',
    imageBleed: true,
    alt: 'SANTEK coconut shell activated carbon 1050 IV 25 kg bag for water filtration Kerala',
    shortDescription:
      'High-activity 1050 IV coconut shell activated carbon media for chlorine, odor, color, and organic removal in home and commercial RO pre-treatment.',
    enquiryName: 'Carbon 1050 IV',
  },
  {
    id: 'dosing-pump',
    title: 'DOSING PUMP',
    filterGroup: 'membranes-pumps',
    iconType: 'pump',
    image: 'assets/aistudio/dosing_pump_372498c4.png',
    imageFit: 'contain',
    alt: 'SANTEK chemical dosing pump for industrial RO plants and commercial water treatment in Kerala',
    shortDescription:
      'Precision chemical dosing pump for controlled antiscalant, chlorine, and pH treatment in commercial RO plants and industrial RO systems.',
    enquiryName: 'Dosing Pump',
  },
  {
    id: 'mno2',
    title: 'MNO2',
    filterGroup: 'media-cartridges',
    iconType: 'mno2',
    image: 'assets/aistudio/mno2_09a5dfb1.png',
    imageFit: 'cover',
    imagePosition: 'bottom',
    imageBleed: true,
    alt: 'SANTEK manganese dioxide MnO2 iron removal media 25 kg bag in Kerala',
    shortDescription:
      'Manganese dioxide (MnO2) granular media used in FRP vessels for targeted water iron content removal, manganese, and hydrogen sulfide reduction.',
    enquiryName: 'MnO2 (Manganese Dioxide Media)',
  },
  {
    id: 'booster-pump-100-gpd',
    title: 'BOOSTER PUMP 100 GPD',
    filterGroup: 'membranes-pumps',
    iconType: 'pump',
    image: 'assets/aistudio/booster_pump_dc958003.png',
    imageFit: 'contain',
    alt: 'SANTEK 100 GPD RO booster pump and RO parts in Kerala',
    shortDescription:
      'Quiet diaphragm RO booster pump and replacement RO parts delivering steady feed pressure for 80 GPD and 100 GPD RO membranes.',
    enquiryName: 'Booster Pump 100 GPD',
  },
  {
    id: 'membrane',
    title: 'MEMBRANE',
    filterGroup: 'membranes-pumps',
    iconType: 'membrane',
    image: 'assets/aistudio/membrane_small_6f7a54d2.png',
    imageFit: 'contain',
    alt: 'SANTEK RO membranes 80 GPD, 100 GPD, 4021, 4040, and 8040 for commercial and industrial RO plants',
    shortDescription:
      'High-rejection RO membranes (80 GPD, 100 GPD, 4021, 4040, 8040) for residential purifiers, commercial RO plants, and industrial RO skids.',
    variants: [
      {
        id: 'membrane-80-gpd',
        label: '80 GPD',
        enquiryName: 'Membrane 80 GPD',
        description: '80 GPD reverse osmosis membrane element suited for daily household drinking water systems.',
        image: 'assets/aistudio/membrane_small_6f7a54d2.png',
        imageFit: 'contain',
        alt: 'santek 80 GPD RO Membrane element',
        specs: [
          'Fits standard 1812 residential membrane housings',
          'High dissolved-salt & TDS rejection for crisp taste',
          'Low feed-pressure operation for domestic booster pumps',
        ],
      },
      {
        id: 'membrane-100-gpd',
        label: '100 GPD',
        enquiryName: 'Membrane 100 GPD',
        description: '100 GPD reverse osmosis membrane delivering higher daily output for busy homes and offices.',
        image: 'assets/aistudio/membrane_small_6f7a54d2.png',
        imageFit: 'contain',
        alt: 'santek 100 GPD RO Membrane element',
        specs: [
          'Faster tank recovery for high-demand households',
          'Reliable reduction of hardness, salts, and impurities',
          'Compatible with standard 100 GPD RO purifiers',
        ],
      },
      {
        id: 'membrane-4021',
        label: '4021',
        enquiryName: 'Membrane 4021',
        description: 'Compact 4" x 21" Ultra Low Pressure (ULP) RO membrane element built for space-saving commercial purifiers.',
        image: 'assets/aistudio/4021_781a690f.png',
        imageFit: 'contain',
        alt: 'santek ULP 4021 commercial RO Membrane element',
        specs: [
          'Model: SANTEK-4021-ULP | Ultra Low Pressure operation',
          'Compact 4" x 21" FRP-wrapped commercial element',
          'Ideal for cafés, clinics, offices, and compact RO skids',
        ],
      },
      {
        id: 'membrane-4040',
        label: '4040',
        enquiryName: 'Membrane 4040',
        description: 'Commercial 4" x 40" Ultra Low Pressure (ULP) RO membrane element built for light-industrial and institutional RO plants.',
        image: 'assets/aistudio/4040_41e1bb83.png',
        imageFit: 'contain',
        alt: 'santek ULP 4040 commercial RO Membrane element',
        specs: [
          'Model: SANTEK-4040-ULP | Energy-saving low-pressure flow',
          '4" x 40" FRP outer wrap for durable plant service',
          'Built for schools, hotels, apartments, and commercial plants',
        ],
      },
      {
        id: 'membrane-8040',
        label: '8040',
        enquiryName: 'Membrane 8040',
        description: 'High-capacity 8" x 40" Ultra Low Pressure (ULP) industrial RO membrane element engineered for large-scale water plants.',
        image: 'assets/aistudio/8040_a302f70e.png',
        imageFit: 'contain',
        alt: 'santek ULP 8040 industrial RO Membrane element',
        specs: [
          'Model: SANTEK-8040-ULP | Ultra Low Pressure high output',
          '8" x 40" heavy-duty industrial FRP-wrapped element',
          'Suited for factories, bottling lines, and large RO skids',
        ],
      },
    ],
  },
];

/* ==========================================================================
   3. HELPERS (Safe DOM creation — no innerHTML with dynamic text)
   ========================================================================== */
function createSvgIcon(type) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 64 64');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');

  const circle = document.createElementNS(ns, 'circle');
  circle.setAttribute('cx', '32');
  circle.setAttribute('cy', '32');
  circle.setAttribute('r', '20');
  circle.setAttribute('stroke', '#3CC8E8');
  circle.setAttribute('stroke-width', '2');

  const inner = document.createElementNS(ns, 'path');
  if (type === 'frp' || type === 'sediment' || type === 'mineral' || type === 'purifier') {
    inner.setAttribute('d', 'M24 18h16v28H24z');
  } else if (type === 'valve' || type === 'solenoid' || type === 'pump') {
    inner.setAttribute('d', 'M18 32h28M32 18v28');
  } else {
    inner.setAttribute('d', 'M22 24h20v16H22z');
  }
  inner.setAttribute('stroke', '#C9B37E');
  inner.setAttribute('stroke-width', '2');

  svg.appendChild(circle);
  svg.appendChild(inner);
  return svg;
}

function createResilientImageBox(
  src,
  alt,
  label,
  iconType,
  isCompact,
  imageFit,
  imagePosition,
  imageBleed
) {
  const wrapper = document.createElement('div');
  const posClass = !isCompact && imagePosition === 'bottom' ? ' is-bottom' : '';
  const bleedClass = !isCompact && imageBleed ? ' has-bleed' : '';
  wrapper.className = `${isCompact ? 'variant-thumb' : 'product-thumb'}${
    imageFit === 'contain' ? ' is-contain' : ''
  }${posClass}${bleedClass}`;

  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.loading = 'lazy';
  img.setAttribute('referrerpolicy', 'no-referrer');

  img.addEventListener('error', () => {
    img.remove();
    const fallback = document.createElement('div');
    fallback.className = 'thumb-placeholder';
    fallback.appendChild(createSvgIcon(iconType));

    const titleEl = document.createElement('span');
    titleEl.className = 'thumb-label';
    titleEl.textContent = label;
    fallback.appendChild(titleEl);

    wrapper.appendChild(fallback);
  });

  wrapper.appendChild(img);
  return wrapper;
}

function sanitizeInput(val, maxLen) {
  return String(val || '').replace(/[<>]/g, '').trim().slice(0, maxLen);
}

/* ==========================================================================
   4. INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const formLoadedAt = Date.now();
  let activeFilter = 'all';
  let searchQuery = '';
  let expandedCategoryId = null;

  // Populate business config placeholders safely with textContent
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.getAttribute('data-config');
    if (key && BUSINESS_CONFIG[key]) {
      el.textContent = BUSINESS_CONFIG[key];
    }
  });

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Logo image fallback to spaced serif "SANTEK" text
  document.querySelectorAll('.brand-link').forEach((link) => {
    const img = link.querySelector('.brand-logo-img');
    const fallback = link.querySelector('.brand-fallback');
    if (img && fallback) {
      img.addEventListener('error', () => {
        img.hidden = true;
        fallback.hidden = false;
      });
    }
  });

  // WhatsApp URLs
  const waDigits = BUSINESS_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  const waTarget = waDigits || BUSINESS_CONFIG.whatsappNumber;
  const waHref = `https://wa.me/${encodeURIComponent(waTarget)}?text=${encodeURIComponent(
    'Hello santek, I would like a quote for water treatment products.'
  )}`;
  ['contact-whatsapp-btn', 'floating-whatsapp-btn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', waHref);
  });

  // Google Maps direct link & embed
  const mapLocationLink = document.getElementById('map-location-link');
  if (mapLocationLink && BUSINESS_CONFIG.locationUrl) {
    mapLocationLink.setAttribute('href', BUSINESS_CONFIG.locationUrl);
  }

  if (BUSINESS_CONFIG.mapEmbedUrl && BUSINESS_CONFIG.mapEmbedUrl.startsWith('https://')) {
    const mapContainer = document.getElementById('map-container');
    if (mapContainer) {
      mapContainer.className = 'map-embed-frame';
      mapContainer.textContent = '';
      const iframe = document.createElement('iframe');
      iframe.title = 'santek Location Map';
      iframe.src = BUSINESS_CONFIG.mapEmbedUrl;
      iframe.loading = 'lazy';
      iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
      mapContainer.appendChild(iframe);
    }
  }

  // Sticky Header & Back to Top
  const header = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (backToTopBtn) backToTopBtn.hidden = y <= 480;
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Menu
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const nextOpen = mobileNav.hidden;
      mobileNav.hidden = !nextOpen;
      mobileToggle.setAttribute('aria-expanded', String(nextOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNav.hidden) {
        mobileNav.hidden = true;
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.focus();
      }
    });
  }

  // Scroll-Spy for active navigation highlight
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('[data-nav]');
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );
  sections.forEach((sec) => spyObserver.observe(sec));

  // Section reveal on scroll
  const revealEls = document.querySelectorAll('.reveal-section');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // Accessible FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const wasOpen = btn.getAttribute('aria-expanded') === 'true';
      faqTriggers.forEach((other) => {
        other.setAttribute('aria-expanded', 'false');
        const panelId = other.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.hidden = true;
      });
      if (!wasOpen) {
        btn.setAttribute('aria-expanded', 'true');
        const targetId = btn.getAttribute('aria-controls');
        const targetPanel = targetId ? document.getElementById(targetId) : null;
        if (targetPanel) targetPanel.hidden = false;
      }
    });
  });

  // Populate Product Dropdown
  const productSelect = document.getElementById('quote-product');
  if (productSelect) {
    PRODUCT_CATALOG.forEach((cat) => {
      if (cat.variants && cat.variants.length > 0) {
        cat.variants.forEach((variant) => {
          const opt = document.createElement('option');
          opt.value = variant.enquiryName;
          opt.textContent = variant.enquiryName;
          productSelect.appendChild(opt);
        });
      } else if (cat.enquiryName) {
        const opt = document.createElement('option');
        opt.value = cat.enquiryName;
        opt.textContent = cat.enquiryName;
        productSelect.appendChild(opt);
      }
    });
    const customOpt = document.createElement('option');
    customOpt.value = 'Custom System / Multiple Products';
    customOpt.textContent = 'Custom System / Multiple Products';
    productSelect.appendChild(customOpt);
  }

  // Enquire Handoff
  function enquireForProduct(productName) {
    if (productSelect) {
      productSelect.value = productName;
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nameInput = document.getElementById('quote-name');
    if (nameInput) {
      window.setTimeout(() => nameInput.focus({ preventScroll: true }), 480);
    }
  }

  // Render Products Grid with Row-Aware Full-Width Inline Mega-Panel
  const productsGrid = document.getElementById('products-grid');
  const productsEmpty = document.getElementById('products-empty');
  const productCountEl = document.getElementById('product-count');
  const lgMedia = window.matchMedia('(min-width: 1024px)');
  const mdMedia = window.matchMedia('(min-width: 768px)');

  function getGridColumns() {
    if (lgMedia.matches) return 3;
    if (mdMedia.matches) return 2;
    return 1;
  }

  function getFilteredCategories() {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCT_CATALOG.filter((cat) => {
      const matchesFilter = activeFilter === 'all' || cat.filterGroup === activeFilter;
      if (!matchesFilter) return false;
      if (!q) return true;

      const inCat =
        cat.title.toLowerCase().includes(q) || cat.shortDescription.toLowerCase().includes(q);
      const inVar =
        cat.variants &&
        cat.variants.some(
          (v) =>
            v.label.toLowerCase().includes(q) ||
            v.enquiryName.toLowerCase().includes(q) ||
            v.description.toLowerCase().includes(q)
        );
      return Boolean(inCat || inVar);
    });
  }

  function buildMegaPanel(cat, query) {
    const panel = document.createElement('div');
    panel.id = `mega-panel-${cat.id}`;
    panel.className = 'mega-panel';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', `${cat.title} models`);

    const headerBar = document.createElement('div');
    headerBar.className = 'mega-panel-header';

    const heading = document.createElement('h3');
    heading.className = 'mega-panel-title';
    heading.textContent = `${cat.title} — `;

    const countSpan = document.createElement('span');
    countSpan.className = 'mega-panel-count';
    countSpan.textContent = `${cat.variants.length} Available Models`;
    heading.appendChild(countSpan);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'mega-panel-close';
    closeBtn.setAttribute('aria-label', `Close ${cat.title} models`);
    closeBtn.textContent = '\u2715';
    closeBtn.addEventListener('click', () => {
      expandedCategoryId = null;
      renderProducts();
    });

    headerBar.appendChild(heading);
    headerBar.appendChild(closeBtn);
    panel.appendChild(headerBar);

    const subGrid = document.createElement('div');
    subGrid.className = 'mega-panel-grid';

    cat.variants.forEach((variant) => {
      const vCard = document.createElement('article');
      const isMatch =
        Boolean(query) &&
        (variant.label.toLowerCase().includes(query) ||
          variant.enquiryName.toLowerCase().includes(query) ||
          variant.description.toLowerCase().includes(query));
      vCard.className = isMatch ? 'variant-card is-match' : 'variant-card';

      const topWrap = document.createElement('div');
      topWrap.appendChild(
        createResilientImageBox(
          variant.image,
          variant.alt,
          variant.label,
          cat.iconType,
          true,
          variant.imageFit
        )
      );

      const vTitle = document.createElement('h4');
      vTitle.className = 'variant-title';
      vTitle.textContent = variant.label;
      topWrap.appendChild(vTitle);

      const vDesc = document.createElement('p');
      vDesc.className = 'variant-desc';
      vDesc.textContent = variant.description;
      topWrap.appendChild(vDesc);

      if (variant.specs && variant.specs.length > 0) {
        const specList = document.createElement('ul');
        specList.className = 'variant-specs';
        variant.specs.forEach((point) => {
          const li = document.createElement('li');
          li.textContent = point;
          specList.appendChild(li);
        });
        topWrap.appendChild(specList);
      }

      const vBtn = document.createElement('button');
      vBtn.type = 'button';
      vBtn.className = 'btn btn-primary variant-enquire-btn';
      vBtn.textContent = 'Enquire >';
      vBtn.addEventListener('click', () => enquireForProduct(variant.enquiryName));

      vCard.appendChild(topWrap);
      vCard.appendChild(vBtn);
      subGrid.appendChild(vCard);
    });

    panel.appendChild(subGrid);
    return panel;
  }

  function renderProducts() {
    if (!productsGrid) return;
    productsGrid.textContent = '';

    const q = searchQuery.trim().toLowerCase();
    const filtered = getFilteredCategories();

    if (expandedCategoryId && !filtered.some((cat) => cat.id === expandedCategoryId)) {
      expandedCategoryId = null;
    }

    if (productCountEl) {
      productCountEl.textContent = `Showing ${filtered.length} of ${PRODUCT_CATALOG.length} categories`;
    }

    if (productsEmpty) {
      productsEmpty.hidden = filtered.length > 0;
    }

    const cols = getGridColumns();
    for (let i = 0; i < filtered.length; i += cols) {
      const row = filtered.slice(i, i + cols);
      let activeCategoryInRow = null;

      row.forEach((cat) => {
        const hasVariants = Boolean(cat.variants && cat.variants.length > 0);
        const isExpanded = expandedCategoryId === cat.id && hasVariants;
        if (isExpanded) {
          activeCategoryInRow = cat;
        }

        const card = document.createElement('article');
        card.className = isExpanded
          ? 'glass-card product-card is-expanded'
          : 'glass-card product-card';

        card.appendChild(
          createResilientImageBox(
            cat.image,
            cat.alt,
            cat.title,
            cat.iconType,
            false,
            cat.imageFit,
            cat.imagePosition,
            cat.imageBleed
          )
        );

        const head = document.createElement('div');
        head.className = 'product-head';

        const title = document.createElement('h3');
        title.className = 'product-title';
        title.textContent = cat.title;
        head.appendChild(title);

        if (hasVariants) {
          const count = document.createElement('span');
          count.className = 'variant-count';
          count.textContent = `${cat.variants.length} sizes / models`;
          head.appendChild(count);
        }
        card.appendChild(head);

        const desc = document.createElement('p');
        desc.className = 'product-desc';
        desc.textContent = cat.shortDescription;
        card.appendChild(desc);

        const actions = document.createElement('div');
        actions.className = 'product-actions';

        if (hasVariants) {
          const toggleBtn = document.createElement('button');
          toggleBtn.type = 'button';
          toggleBtn.className = 'expand-btn';
          toggleBtn.setAttribute('aria-expanded', String(isExpanded));
          toggleBtn.setAttribute('aria-controls', `mega-panel-${cat.id}`);

          const btnLabel = document.createElement('span');
          btnLabel.textContent = isExpanded ? 'Hide Products' : 'Show Products';
          const chevron = document.createElement('span');
          chevron.className = 'faq-chevron';
          chevron.setAttribute('aria-hidden', 'true');

          toggleBtn.appendChild(btnLabel);
          toggleBtn.appendChild(chevron);

          toggleBtn.addEventListener('click', () => {
            expandedCategoryId = expandedCategoryId === cat.id ? null : cat.id;
            renderProducts();
          });

          actions.appendChild(toggleBtn);
        } else {
          const enquireBtn = document.createElement('button');
          enquireBtn.type = 'button';
          enquireBtn.className = 'btn btn-primary btn-sm enquire-full-btn';
          enquireBtn.textContent = 'Enquire >';
          enquireBtn.addEventListener('click', () =>
            enquireForProduct(cat.enquiryName || cat.title)
          );
          actions.appendChild(enquireBtn);
        }

        card.appendChild(actions);

        if (isExpanded) {
          const connector = document.createElement('span');
          connector.className = 'product-card-connector';
          connector.setAttribute('aria-hidden', 'true');
          card.appendChild(connector);
        }

        productsGrid.appendChild(card);
      });

      if (activeCategoryInRow && activeCategoryInRow.variants) {
        productsGrid.appendChild(buildMegaPanel(activeCategoryInRow, q));
      }
    }
  }

  lgMedia.addEventListener('change', renderProducts);
  mdMedia.addEventListener('change', renderProducts);
  renderProducts();

  const searchInput = document.getElementById('product-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      const q = searchQuery.trim().toLowerCase();
      const filtered = getFilteredCategories();
      if (q) {
        const matchCat = filtered.find(
          (cat) =>
            cat.variants &&
            cat.variants.length > 0 &&
            cat.variants.some(
              (v) =>
                v.label.toLowerCase().includes(q) ||
                v.enquiryName.toLowerCase().includes(q) ||
                v.description.toLowerCase().includes(q)
            )
        );
        expandedCategoryId = matchCat ? matchCat.id : null;
      } else {
        expandedCategoryId = null;
      }
      renderProducts();
    });
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      renderProducts();
    });
  });

  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      searchQuery = '';
      activeFilter = 'all';
      expandedCategoryId = null;
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((btn) => {
        const isAll = btn.getAttribute('data-filter') === 'all';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-pressed', String(isAll));
      });
      renderProducts();
    });
  }

  // Form Validation & Submission (Formspree / mailto fallback)
  const quoteForm = document.getElementById('quote-form');
  const formStatus = document.getElementById('form-status');

  function setError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg || '';
    el.hidden = !msg;
  }

  function showStatus(type, msg) {
    if (!formStatus) return;
    formStatus.textContent = msg;
    formStatus.className = `form-status ${type === 'success' ? 'is-success' : type === 'error' ? 'is-error' : ''}`;
    formStatus.hidden = !msg;
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const honeypot = document.getElementById('company_website');
      if (honeypot && honeypot.value.trim() !== '') {
        showStatus('error', 'Submission blocked. Please contact us via WhatsApp.');
        return;
      }

      if (Date.now() - formLoadedAt < 2500) {
        showStatus('error', 'Please review your details for a moment before submitting.');
        return;
      }

      const nameVal = sanitizeInput(document.getElementById('quote-name').value, 100);
      const phoneVal = sanitizeInput(document.getElementById('quote-phone').value, 30);
      const emailVal = sanitizeInput(document.getElementById('quote-email').value, 120);
      const productVal = sanitizeInput(document.getElementById('quote-product').value, 120);
      const messageVal = sanitizeInput(document.getElementById('quote-message').value, 1500);

      let hasError = false;
      if (nameVal.length < 2) {
        setError('error-name', 'Please enter your name (at least 2 characters).');
        hasError = true;
      } else {
        setError('error-name', '');
      }

      if (!/^[+\d][\d\s\-()]{6,22}$/.test(phoneVal)) {
        setError('error-phone', 'Please enter a valid contact phone number.');
        hasError = true;
      } else {
        setError('error-phone', '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal)) {
        setError('error-email', 'Please enter a valid email address.');
        hasError = true;
      } else {
        setError('error-email', '');
      }

      if (!productVal) {
        setError('error-product', 'Please select a product of interest.');
        hasError = true;
      } else {
        setError('error-product', '');
      }

      if (messageVal.length < 10) {
        setError('error-message', 'Please include brief details about your requirement (10+ characters).');
        hasError = true;
      } else {
        setError('error-message', '');
      }

      if (hasError) {
        showStatus('error', 'Please correct the highlighted fields above.');
        return;
      }

      const endpoint = (BUSINESS_CONFIG.formEndpoint || '').trim();
      const isConfigured = endpoint.startsWith('https://') && !endpoint.includes('[YOUR_');

      if (isConfigured) {
        showStatus('', 'Sending your enquiry...');
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              name: nameVal,
              phone: phoneVal,
              email: emailVal,
              product: productVal,
              message: messageVal,
            }),
          });
          if (!response.ok) throw new Error('Submission failed');
          showStatus(
            'success',
            `Thank you, ${nameVal}. Your enquiry for ${productVal} has been sent.`
          );
          quoteForm.reset();
        } catch {
          showStatus(
            'error',
            'Could not reach the form service right now. Please try email or WhatsApp.'
          );
        }
        return;
      }

      // Mailto fallback
      const recipient = BUSINESS_CONFIG.email.includes('[YOUR')
        ? ''
        : encodeURIComponent(BUSINESS_CONFIG.email);
      const subject = encodeURIComponent(`santek Quote Request: ${productVal}`);
      const body = encodeURIComponent(
        `Name: ${nameVal}\nPhone: ${phoneVal}\nEmail: ${emailVal}\nProduct of Interest: ${productVal}\n\nMessage:\n${messageVal}`
      );
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      showStatus(
        'success',
        `Your email client has been prepared for ${productVal}. Replace [YOUR_FORMSPREE_ID] in script.js for direct form submission.`
      );
    });
  }

  // Accessible Privacy & Terms Modals
  const legalModal = document.getElementById('legal-modal');
  const legalTitle = document.getElementById('legal-modal-title');
  const legalBody = document.getElementById('legal-modal-body');
  const legalClose = document.getElementById('legal-modal-close');
  const legalDone = document.getElementById('legal-modal-done');
  let lastTriggerEl = null;

  function openLegalModal(kind, triggerEl) {
    if (!legalModal || !legalTitle || !legalBody) return;
    lastTriggerEl = triggerEl;
    legalBody.textContent = '';

    const sections =
      kind === 'privacy'
        ? [
            {
              p: `This Privacy Policy outlines how ${BUSINESS_CONFIG.brandName} handles contact details submitted through our quote request form. Update this placeholder text to match your business policies.`,
            },
            {
              h: '1. Information You Provide',
              p: 'When you submit an enquiry, we receive your name, phone number, email address, selected product of interest, and message solely to respond to your quote or sizing question.',
            },
            {
              h: '2. Browser Storage & Tracking',
              p: 'This site does not store personal form data in browser cookies or local storage.',
            },
            {
              h: '3. Privacy Requests',
              p: `To update or remove a prior enquiry, please email ${BUSINESS_CONFIG.email}.`,
            },
          ]
        : [
            {
              p: `These Terms of Use govern access to the ${BUSINESS_CONFIG.brandName} informational website and product enquiry service. Customize this placeholder text prior to launch.`,
            },
            {
              h: '1. Product Information & Sizing',
              p: `Descriptions provide general guidance across water filtration components. Final system sizing and pricing are confirmed in written quotations issued by ${BUSINESS_CONFIG.brandName}.`,
            },
            {
              h: '2. Quotes & Availability',
              p: 'Submitting a quote request does not create a binding contract. Lead times and delivery terms are confirmed separately per order.',
            },
          ];

    legalTitle.textContent = kind === 'privacy' ? 'Privacy Policy' : 'Terms of Use';

    sections.forEach((sec) => {
      if (sec.h) {
        const h3 = document.createElement('h3');
        h3.textContent = sec.h;
        legalBody.appendChild(h3);
      }
      const p = document.createElement('p');
      p.textContent = sec.p;
      legalBody.appendChild(p);
    });

    legalModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (legalClose) legalClose.focus();
  }

  function closeLegalModal() {
    if (!legalModal) return;
    legalModal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl) lastTriggerEl.focus();
  }

  document.querySelectorAll('.legal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.getAttribute('data-legal') === 'terms' ? 'terms' : 'privacy';
      openLegalModal(kind, btn);
    });
  });

  if (legalClose) legalClose.addEventListener('click', closeLegalModal);
  if (legalDone) legalDone.addEventListener('click', closeLegalModal);
  if (legalModal) {
    legalModal.addEventListener('click', (e) => {
      if (e.target === legalModal) closeLegalModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !legalModal.hidden) closeLegalModal();
    });
  }
});
