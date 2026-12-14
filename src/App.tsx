import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  APPLICATIONS,
  BUSINESS_CONFIG,
  FAQ_ITEMS,
  FILTRATION_STEPS,
  FILTER_CHIPS,
  PRODUCT_CATALOG,
  WHY_CHOOSE_POINTS,
  getAllEnquiryOptions,
  type FilterGroup,
  type ProductVisualType,
} from './data/santekData';
import { ProductIcon } from './components/ProductIcon';
import { LegalModal } from './components/LegalModal';
import { IronMediaSection } from './components/IronMediaSection';

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'iron-media', label: 'Iron Media' },
  { id: 'about', label: 'About' },
  { id: 'water-filtration', label: 'Water Filtration' },
  { id: 'products', label: 'Products' },
  { id: 'applications', label: 'Applications' },
  { id: 'contact', label: 'Contact' },
];

interface ResilientImageProps {
  src: string;
  alt: string;
  visualType: ProductVisualType;
  label: string;
  compact?: boolean;
  fit?: 'cover' | 'contain';
  position?: 'center' | 'bottom';
  bleed?: boolean;
}

const ResilientProductImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  visualType,
  label,
  compact = false,
  fit = 'cover',
  position = 'center',
  bleed = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full aspect-[4/3] overflow-hidden bg-[#06111F] flex items-center justify-center ${
        compact
          ? 'rounded-lg border border-[#C9B37E]/20'
          : 'rounded-[12px] border border-[rgba(201,179,126,0.3)]'
      }`}
    >
      {!failed ? (
        <>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full transition-transform duration-500 ${
              fit === 'contain' ? 'object-contain' : 'object-cover'
            } ${
              position === 'bottom' ? 'object-bottom origin-bottom' : 'object-center'
            } ${
              !compact
                ? bleed
                  ? 'scale-[1.03] group-hover:scale-105 hover:scale-105'
                  : 'group-hover:scale-105 hover:scale-105'
                : ''
            }`}
          />
          {!compact && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[12px] shadow-[inset_0_0_22px_#0A1A2D]"
            />
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center text-center p-3 w-full h-full bg-[radial-gradient(circle_at_50%_30%,rgba(60,200,232,0.12),transparent_70%)]">
          <ProductIcon
            type={visualType}
            className={compact ? 'w-10 h-10 mb-1.5' : 'w-14 h-14 mb-2'}
          />
          <span className="text-[11px] font-medium text-[#B7C8D8] tracking-wide truncate max-w-full px-2">
            {label}
          </span>
        </div>
      )}
    </div>
  );
};

interface BrandLogoProps {
  size?: 'header' | 'footer';
}

const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'header' }) => {
  const [logoMissing, setLogoMissing] = useState(false);

  if (logoMissing) {
    return (
      <span
        className={`inline-flex items-center font-display font-semibold tracking-[0.22em] text-[#E8F1F8] whitespace-nowrap select-none leading-none ${
          size === 'header' ? 'text-xl sm:text-2xl' : 'text-2xl'
        }`}
      >
        <span>{BUSINESS_CONFIG.brandName}</span>
        <span
          className="-ml-[0.16em] -translate-y-[6px] flex items-center justify-center w-[10px] h-[10px] rounded-full border border-[#C9B37E]/80 text-[#C9B37E] font-sans text-[4px] font-medium leading-none tracking-[-0.02em] p-0 shrink-0"
          aria-hidden="true"
        >
          TM
        </span>
      </span>
    );
  }

  return (
    <img
      src="assets/logo.png"
      alt="SANTEK Kerala water treatment and filtration logo"
      width={size === 'header' ? 140 : 160}
      height={size === 'header' ? 36 : 42}
      referrerPolicy="no-referrer"
      onError={() => setLogoMissing(true)}
      className={size === 'header' ? 'h-8 sm:h-9 w-auto object-contain' : 'h-10 w-auto object-contain'}
    />
  );
};

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  product?: string;
  message?: string;
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Products state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(null);
  const [gridColumns, setGridColumns] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.matchMedia('(min-width: 1024px)').matches) return 3;
    if (window.matchMedia('(min-width: 768px)').matches) return 2;
    return 1;
  });

  // FAQ state
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  // Legal modal state
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | null>(null);

  // Contact form state
  const allProductOptions = useMemo(() => getAllEnquiryOptions(), []);
  const [formLoadedAt] = useState<number>(() => Date.now());
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'idle' | 'submitting' | 'success' | 'error';
    text: string;
  }>({ type: 'idle', text: '' });

  const nameInputRef = useRef<HTMLInputElement>(null);

  // Scroll listener for sticky header & back-to-top
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      setShowBackToTop(y > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for active navigation section
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Subtle section reveal on scroll
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal-section');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  // Track responsive grid column count (3 desktop, 2 tablet, 1 mobile)
  useEffect(() => {
    const lgQuery = window.matchMedia('(min-width: 1024px)');
    const mdQuery = window.matchMedia('(min-width: 768px)');
    const updateColumns = () => {
      if (lgQuery.matches) setGridColumns(3);
      else if (mdQuery.matches) setGridColumns(2);
      else setGridColumns(1);
    };
    updateColumns();
    lgQuery.addEventListener('change', updateColumns);
    mdQuery.addEventListener('change', updateColumns);
    return () => {
      lgQuery.removeEventListener('change', updateColumns);
      mdQuery.removeEventListener('change', updateColumns);
    };
  }, []);

  // Filtered product categories
  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCT_CATALOG.filter((cat) => {
      const matchesFilter = activeFilter === 'all' || cat.filterGroup === activeFilter;
      if (!matchesFilter) return false;
      if (!q) return true;

      const inCategory =
        cat.title.toLowerCase().includes(q) || cat.shortDescription.toLowerCase().includes(q);
      const inVariants = cat.variants?.some(
        (v) =>
          v.label.toLowerCase().includes(q) ||
          v.enquiryName.toLowerCase().includes(q) ||
          v.description.toLowerCase().includes(q)
      );
      return Boolean(inCategory || inVariants);
    });
  }, [searchQuery, activeFilter]);

  // Auto-expand first matching multi-model category when searching for a specific sub-model
  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      setExpandedCategoryId((prev) =>
        prev && filteredCategories.some((cat) => cat.id === prev) ? prev : null
      );
      return;
    }

    const matchingMultiCategory = filteredCategories.find(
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

    if (matchingMultiCategory) {
      setExpandedCategoryId(matchingMultiCategory.id);
    } else {
      setExpandedCategoryId((prev) =>
        prev && filteredCategories.some((cat) => cat.id === prev) ? prev : null
      );
    }
  }, [searchQuery, filteredCategories]);

  // Group filtered categories into visual rows matching active column count
  const productRows = useMemo(() => {
    const rows: typeof filteredCategories[] = [];
    for (let i = 0; i < filteredCategories.length; i += gridColumns) {
      rows.push(filteredCategories.slice(i, i + gridColumns));
    }
    return rows;
  }, [filteredCategories, gridColumns]);

  const toggleCategory = (id: string) => {
    setExpandedCategoryId((prev) => (prev === id ? null : id));
  };

  const handleEnquire = (productName: string) => {
    setSelectedProduct(productName);
    setFormErrors((prev) => ({ ...prev, product: undefined }));
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 500);
  };

  const sanitizeText = (value: string, maxLength: number) =>
    value.replace(/[<>]/g, '').trim().slice(0, maxLength);

  const validateForm = (): FormErrors => {
    const errors: FormErrors = {};
    const cleanName = sanitizeText(name, 100);
    const cleanPhone = sanitizeText(phone, 30);
    const cleanEmail = sanitizeText(email, 120);
    const cleanMessage = sanitizeText(message, 1500);

    if (cleanName.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[+\d][\d\s\-()]{6,22}$/.test(cleanPhone)) {
      errors.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!selectedProduct) {
      errors.product = 'Please select a product of interest.';
    }
    if (cleanMessage.length < 10) {
      errors.message = 'Please include brief details about your requirement (10+ characters).';
    }
    return errors;
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Anti-bot honeypot & time check
    if (honeypot.trim() !== '') {
      setSubmitStatus({
        type: 'error',
        text: 'Submission blocked. Please try again or contact us via WhatsApp.',
      });
      return;
    }

    if (Date.now() - formLoadedAt < 2500) {
      setSubmitStatus({
        type: 'error',
        text: 'Please review your details for a moment before submitting.',
      });
      return;
    }

    const errors = validateForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmitStatus({
        type: 'error',
        text: 'Please correct the highlighted fields below.',
      });
      return;
    }

    const payload = {
      name: sanitizeText(name, 100),
      phone: sanitizeText(phone, 30),
      email: sanitizeText(email, 120),
      product: sanitizeText(selectedProduct, 120),
      message: sanitizeText(message, 1500),
    };

    const endpoint = BUSINESS_CONFIG.formEndpoint.trim();
    const hasConfiguredHttpsEndpoint =
      endpoint.startsWith('https://') && !endpoint.includes('[YOUR_');

    if (hasConfiguredHttpsEndpoint) {
      setSubmitStatus({ type: 'submitting', text: 'Sending your enquiry...' });
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Request failed');
        }
        setSubmitStatus({
          type: 'success',
          text: `Thank you, ${payload.name}. Your enquiry for ${payload.product} has been sent.`,
        });
        setName('');
        setPhone('');
        setEmail('');
        setSelectedProduct('');
        setMessage('');
        setFormErrors({});
      } catch {
        setSubmitStatus({
          type: 'error',
          text: 'Could not reach the form service right now. Please try email or WhatsApp below.',
        });
      }
      return;
    }

    // Mailto fallback when third-party endpoint is not yet configured
    const recipient = BUSINESS_CONFIG.email.includes('[YOUR')
      ? ''
      : encodeURIComponent(BUSINESS_CONFIG.email);
    const subject = encodeURIComponent(`santek Quote Request: ${payload.product}`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nPhone: ${payload.phone}\nEmail: ${payload.email}\nProduct of Interest: ${payload.product}\n\nMessage:\n${payload.message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setSubmitStatus({
      type: 'success',
      text: `Your email client has been prepared for ${payload.product}. Connect a Formspree endpoint in BUSINESS_CONFIG for direct in-page delivery.`,
    });
  };

  const whatsappDigits = BUSINESS_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        'Hello santek, I would like a quote for water treatment products.'
      )}`
    : `https://wa.me/${encodeURIComponent('[YOUR WHATSAPP NUMBER]')}?text=${encodeURIComponent(
        'Hello santek, I would like a quote for water treatment products.'
      )}`;

  return (
    <div className="min-h-screen bg-[#06111F] text-[#E8F1F8] flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* A) STICKY HEADER (3-zone contract) */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
          isScrolled
            ? 'bg-[#06111F]/95 backdrop-blur-md border-b border-[#C9B37E]/25 shadow-xl'
            : 'bg-[#06111F]/40 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Brand logo slot */}
          <a
            href="#home"
            className="inline-flex items-center shrink-0 focus-visible:rounded"
            aria-label="santek Home"
          >
            <BrandLogo size="header" />
          </a>

          {/* Zone 2: Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#3CC8E8]'
                      : 'text-[#B7C8D8] hover:text-[#E8F1F8]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C9B37E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#3CC8E8] text-[#06111F] text-sm font-semibold hover:bg-[#5fd4ee] transition-colors whitespace-nowrap shrink-0"
            >
              Get a Quote
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#C9B37E]/30 text-[#E8F1F8] hover:border-[#3CC8E8] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="lg:hidden bg-[#06111F]/98 border-b border-[#C9B37E]/25 px-4 pb-5 pt-2"
          >
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0A1A2D] text-[#3CC8E8]'
                        : 'text-[#E8F1F8] hover:bg-[#0A1A2D]/70'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#3CC8E8] text-[#06111F] text-base font-semibold"
              >
                Get a Quote
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* B) HOME / HERO */}
        <section
          id="home"
          className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-16 overflow-hidden"
        >
          {/* Glowing cyan radial light + subtle water-ripple & bubble ambiance */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[780px] sm:h-[780px] rounded-full bg-[radial-gradient(circle,rgba(60,200,232,0.16)_0%,rgba(10,26,45,0.08)_45%,transparent_72%)]" />
            <div className="hero-ripple absolute top-[45%] left-1/2 w-[420px] h-[420px] sm:w-[640px] sm:h-[640px] rounded-full border border-[#3CC8E8]/20" />
            <div className="hero-ripple-delayed absolute top-[45%] left-1/2 w-[420px] h-[420px] sm:w-[640px] sm:h-[640px] rounded-full border border-[#C9B37E]/15" />
            <span className="hero-bubble absolute top-[28%] left-[18%] w-2 h-2 rounded-full bg-[#3CC8E8]/35" />
            <span className="hero-bubble absolute top-[62%] right-[16%] w-2.5 h-2.5 rounded-full bg-[#3CC8E8]/25" />
            <span className="hero-bubble absolute bottom-[24%] left-[32%] w-1.5 h-1.5 rounded-full bg-[#C9B37E]/30" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xs sm:text-sm tracking-[0.22em] text-[#C9B37E] font-medium mb-5">
                <span className="lowercase">santek</span>{' '}
                <span className="uppercase">Kerala · Water Treatment Systems &amp; RO Parts</span>
              </p>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-tight text-[#E8F1F8] leading-[1.12]">
                Purity, Engineered.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#B7C8D8] leading-relaxed max-w-2xl mx-auto">
                Trusted across Kerala for water filtration, water purification, and industrial RO
                plants—supplying the best FRP vessels (844–4872), multiport valves (MPV), iron
                removal media, RO membranes, booster &amp; dosing pumps, and genuine RO parts.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#3CC8E8] text-[#06111F] text-sm sm:text-base font-semibold hover:bg-[#5fd4ee] transition-colors whitespace-nowrap"
                >
                  Explore Our Range
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-lg border border-[#C9B37E]/55 bg-[#0A1A2D]/70 text-[#E8F1F8] text-sm sm:text-base font-medium hover:border-[#3CC8E8] hover:text-[#3CC8E8] transition-colors whitespace-nowrap"
                >
                  Get a Quote
                </a>
              </div>
            </div>

            {/* Plain-claim trust strip */}
            <div className="mt-16 max-w-4xl mx-auto">
              <div className="gold-divider mb-7" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                <div>
                  <p className="text-sm font-semibold text-[#E8F1F8]">Best FRP Vessels in Kerala</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#B7C8D8]">
                    Sizes 844 to 4872, 25 NB &amp; 40 NB multiport valves, and genuine RO parts
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#E8F1F8]">Iron &amp; Hard Water Control</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#B7C8D8]">
                    Targeted water iron content removal, MnO2 media &amp; sediment filtration
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#E8F1F8]">Commercial &amp; Industrial RO</p>
                  <p className="mt-1 text-xs sm:text-sm text-[#B7C8D8]">
                    80 GPD, 4021, 4040 &amp; 8040 RO membranes, booster pumps &amp; dosing pumps
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* B2) IRON REMOVAL MEDIA SHOWCASE */}
        <IronMediaSection
          onRequestQuote={() => handleEnquire('Iron Removal Media')}
          whatsappUrl={whatsappUrl}
        />

        <div className="gold-divider max-w-7xl mx-auto" />

        {/* C) ABOUT SANTEK */}
        <section id="about" className="reveal-section py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Editable Company Introduction */}
              <div className="lg:col-span-5">
                <p className="text-xs tracking-[0.2em] uppercase text-[#C9B37E] font-medium mb-3">
                  About <span className="lowercase">santek</span> Kerala
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#E8F1F8] leading-tight">
                  Dependable water filtration &amp; purification supply in Kerala
                </h2>
                <p className="mt-5 text-base text-[#B7C8D8] leading-relaxed">
                  SANTEK Water Treatment supplies tested water filtration, water purification, and
                  RO parts engineered for Kerala households, commercial RO plants, and industrial RO
                  facilities. From Karunagappally across all of Kerala, we deliver durable FRP
                  vessels, multiport valves, and specialized iron removal media promptly.
                </p>
                <p className="mt-4 text-base text-[#B7C8D8] leading-relaxed">
                  Clean water depends on every stage working together—from hard water and sediment
                  filtration inside FRP pressure vessels to high-rejection RO membranes and chemical
                  dosing pumps.
                </p>
              </div>

              {/* Three highlight cards: Quality, Range, Support */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
                <article className="glass-card rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#C9B37E] mb-3">
                      01 · Quality
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#E8F1F8] mb-2.5">
                      Quality
                    </h3>
                    <p className="text-sm text-[#B7C8D8] leading-relaxed">
                      Components chosen for reliable sealing, pressure endurance, and steady
                      filtration output across Kerala borewell and surface water.
                    </p>
                  </div>
                </article>

                <article className="glass-card rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#C9B37E] mb-3">
                      02 · Range
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#E8F1F8] mb-2.5">
                      Range
                    </h3>
                    <p className="text-sm text-[#B7C8D8] leading-relaxed">
                      Complete inventory of FRP vessels (844–4872), multiport valves (25 NB &amp;
                      40 NB), RO membranes, booster &amp; dosing pumps, and media.
                    </p>
                  </div>
                </article>

                <article className="glass-card rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.16em] uppercase text-[#C9B37E] mb-3">
                      03 · Support
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#E8F1F8] mb-2.5">
                      Support
                    </h3>
                    <p className="text-sm text-[#B7C8D8] leading-relaxed">
                      Straightforward help selecting vessel sizes, MPV valve ports, iron removal
                      media, and commercial or industrial RO elements.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <div className="gold-divider max-w-7xl mx-auto" />

        {/* D) WATER FILTRATION EXPLAINED */}
        <section id="water-filtration" className="reveal-section py-20 sm:py-24 bg-[#0A1A2D]/45">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9B37E] font-medium mb-3">
                Water Filtration Kerala · Explained
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#E8F1F8]">
                How a balanced water filtration &amp; purification system works
              </h2>
              <p className="mt-4 text-base text-[#B7C8D8] leading-relaxed">
                Effective water purification in Kerala follows a structured sequence—addressing
                sediment, odor, hardness, water iron content removal, and dissolved salts at each
                stage.
              </p>
            </div>

            {/* 5-step horizontal / responsive flow */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {FILTRATION_STEPS.map((item) => (
                <article key={item.step} className="glass-card rounded-xl p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold tracking-wider text-[#3CC8E8] tabular-nums">
                      STEP {item.step}
                    </span>
                    <span className="h-px flex-1 ml-3 bg-[#C9B37E]/30" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#E8F1F8] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B7C8D8] leading-relaxed">{item.description}</p>
                </article>
              ))}
            </div>

            {/* Why water treatment matters + Accessible FAQ Accordion */}
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 glass-card rounded-xl p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-[#E8F1F8]">
                  Why water treatment matters
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#B7C8D8] leading-relaxed">
                  Untreated borewell, well, or municipal water across Kerala often carries suspended
                  silt, dissolved iron, or mineral hardness. Left unfiltered, iron staining and hard
                  water scale damage bathroom fittings, boilers, and RO membranes.
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#B7C8D8] leading-relaxed">
                  Combining hard water and sediment filtration, iron removal media in FRP vessels,
                  and RO membrane purification protects household plumbing as well as commercial and
                  industrial RO plants.
                </p>
              </div>

              {/* Editable FAQ Accordion */}
              <div className="lg:col-span-7">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <h3 className="font-display text-2xl font-semibold text-[#E8F1F8]">
                    Common Water Treatment Questions
                  </h3>
                  <span className="text-xs text-[#B7C8D8]">Editable reference guide</span>
                </div>

                <div className="space-y-3">
                  {FAQ_ITEMS.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    const panelId = `${faq.id}-panel`;
                    const buttonId = `${faq.id}-btn`;

                    return (
                      <div key={faq.id} className="glass-card rounded-xl overflow-hidden">
                        <h4 className="m-0">
                          <button
                            id={buttonId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-medium text-[#E8F1F8] hover:text-[#3CC8E8] transition-colors"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`w-5 h-5 text-[#C9B37E] shrink-0 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </h4>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          hidden={!isOpen}
                          className="px-5 pb-5 pt-1 text-sm text-[#B7C8D8] leading-relaxed border-t border-[#C9B37E]/15"
                        >
                          {faq.answer}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="gold-divider max-w-7xl mx-auto" />

        {/* E) PRODUCTS */}
        <section id="products" className="reveal-section py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs tracking-[0.2em] uppercase text-[#C9B37E] font-medium mb-3">
                  Product Catalogue
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#E8F1F8]">
                  FRP vessels, water filtration &amp; RO plant parts
                </h2>
                <p className="mt-3 text-base text-[#B7C8D8]">
                  Search by product name, FRP size (844–4872), or RO membrane (80 GPD–8040), filter
                  by category, or select{' '}
                  <strong className="font-medium text-[#E8F1F8]">Show Products</strong> to view
                  models and enquire directly.
                </p>
              </div>

              {/* Search input */}
              <div className="w-full lg:w-80">
                <label htmlFor="product-search" className="sr-only">
                  Search water treatment products
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#B7C8D8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="product-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search (e.g. 1054, 40 NB, 100 GPD, MnO2)..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#0A1A2D] border border-[#C9B37E]/30 text-sm text-[#E8F1F8] placeholder:text-[#B7C8D8]/60 focus:border-[#3CC8E8] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Category filter buttons */}
            <div
              className="mt-7 flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter products by category"
            >
              {FILTER_CHIPS.map((chip) => {
                const isSelected = activeFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setActiveFilter(chip.id)}
                    aria-pressed={isSelected}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#3CC8E8] text-[#06111F]'
                        : 'bg-[#0A1A2D] text-[#B7C8D8] border border-[#C9B37E]/25 hover:border-[#3CC8E8]/60 hover:text-[#E8F1F8]'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
              <span className="ml-auto text-xs text-[#B7C8D8] tabular-nums">
                Showing {filteredCategories.length} of {PRODUCT_CATALOG.length} categories
              </span>
            </div>

            {/* Product Grid */}
            {filteredCategories.length === 0 ? (
              <div className="mt-10 glass-card rounded-xl p-10 text-center">
                <p className="text-base text-[#E8F1F8] font-medium">
                  No products match &ldquo;{searchQuery}&rdquo;.
                </p>
                <p className="mt-2 text-sm text-[#B7C8D8]">
                  Try clearing your search or switching back to all product categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                  className="mt-5 px-5 py-2.5 rounded-lg bg-[#3CC8E8] text-[#06111F] text-sm font-semibold hover:bg-[#5fd4ee] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {productRows.map((row, rowIndex) => {
                  const activeCategoryInRow = row.find(
                    (cat) =>
                      cat.id === expandedCategoryId &&
                      Boolean(cat.variants && cat.variants.length > 0)
                  );
                  const q = searchQuery.trim().toLowerCase();

                  return (
                    <React.Fragment key={`row-${rowIndex}`}>
                      {row.map((category) => {
                        const hasVariants = Boolean(
                          category.variants && category.variants.length > 0
                        );
                        const isExpanded = expandedCategoryId === category.id && hasVariants;
                        const megaPanelId = `mega-panel-${category.id}`;

                        return (
                          <article
                            key={category.id}
                            className={`group glass-card rounded-xl p-5 flex flex-col h-full relative transition-all duration-200 hover:shadow-[0_0_24px_rgba(60,200,232,0.25)] ${
                              isExpanded
                                ? '!border-[#22d3ee] !bg-[#0A1A2D] shadow-[0_0_28px_-6px_rgba(34,211,238,0.28)]'
                                : ''
                            }`}
                          >
                            <ResilientProductImage
                              src={category.image}
                              alt={category.alt}
                              visualType={category.visualType}
                              label={category.title}
                              fit={category.imageFit}
                              position={category.imagePosition}
                              bleed={category.imageBleed}
                            />

                            <div className="mt-4 flex items-baseline justify-between gap-3">
                              <h3 className="font-display text-xl font-semibold text-[#E8F1F8]">
                                {category.title}
                              </h3>
                              {hasVariants && category.variants && (
                                <span className="text-xs text-[#C9B37E] tabular-nums whitespace-nowrap">
                                  {category.variants.length} sizes / models
                                </span>
                              )}
                            </div>

                            <p className="mt-2 text-sm text-[#B7C8D8] leading-relaxed flex-1">
                              {category.shortDescription}
                            </p>

                            {/* Action bar */}
                            <div className="mt-5 pt-4 border-t border-[#C9B37E]/15">
                              {hasVariants ? (
                                <button
                                  type="button"
                                  aria-expanded={isExpanded}
                                  aria-controls={megaPanelId}
                                  onClick={() => toggleCategory(category.id)}
                                  className={`w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap ${
                                    isExpanded
                                      ? 'border-[#22d3ee] bg-[#22d3ee] text-[#06111F] font-semibold'
                                      : 'border-[#3CC8E8]/45 bg-[#06111F]/70 text-[#E8F1F8] hover:bg-[#3CC8E8] hover:text-[#06111F]'
                                  }`}
                                >
                                  <span>{isExpanded ? 'Hide Products' : 'Show Products'}</span>
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${
                                      isExpanded ? 'rotate-180' : ''
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleEnquire(category.enquiryName || category.title)
                                  }
                                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#3CC8E8] text-[#06111F] text-sm font-semibold hover:bg-[#5fd4ee] transition-colors whitespace-nowrap"
                                >
                                  <span>Enquire</span>
                                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                                </button>
                              )}
                            </div>

                            {/* Folder-tab visual bridge linking active card to full-width mega-panel */}
                            {isExpanded && (
                              <span
                                aria-hidden="true"
                                className="hidden md:block absolute left-1/2 -bottom-[11px] -translate-x-1/2 w-5 h-5 rotate-45 bg-[#0A1A2D] border-r border-b border-[#22d3ee]"
                              />
                            )}
                          </article>
                        );
                      })}

                      {/* Full-Width Inline Mega-Panel immediately beneath this row */}
                      {activeCategoryInRow && activeCategoryInRow.variants && (
                        <div
                          id={`mega-panel-${activeCategoryInRow.id}`}
                          role="region"
                          aria-label={`${activeCategoryInRow.title} models`}
                          className="col-span-full mega-panel-enter rounded-xl bg-[#0A1A2D]/95 border border-[#22d3ee]/65 p-5 sm:p-6 shadow-[0_18px_42px_-12px_rgba(34,211,238,0.22)]"
                        >
                          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#C9B37E]/25">
                            <div className="min-w-0">
                              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#E8F1F8]">
                                {activeCategoryInRow.title} —{' '}
                                <span className="text-[#22d3ee] tabular-nums">
                                  {activeCategoryInRow.variants.length} Available Models
                                </span>
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => setExpandedCategoryId(null)}
                              aria-label={`Close ${activeCategoryInRow.title} models`}
                              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#C9B37E]/30 text-[#E8F1F8] hover:border-[#22d3ee] hover:text-[#22d3ee] transition-colors shrink-0"
                            >
                              <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {activeCategoryInRow.variants.map((variant) => {
                              const isVariantHighlighted =
                                Boolean(q) &&
                                (variant.label.toLowerCase().includes(q) ||
                                  variant.enquiryName.toLowerCase().includes(q) ||
                                  variant.description.toLowerCase().includes(q));

                              return (
                                <article
                                  key={variant.id}
                                  className={`rounded-lg p-4 bg-[#06111F]/85 border flex flex-col justify-between transition-colors ${
                                    isVariantHighlighted
                                      ? 'border-[#22d3ee] ring-1 ring-[#22d3ee]/50 shadow-[0_0_20px_-6px_rgba(34,211,238,0.35)]'
                                      : 'border-[#C9B37E]/22 hover:border-[#3CC8E8]/55'
                                  }`}
                                >
                                  <div>
                                    <ResilientProductImage
                                      src={variant.image}
                                      alt={variant.alt}
                                      visualType={activeCategoryInRow.visualType}
                                      label={variant.label}
                                      compact
                                      fit={variant.imageFit}
                                    />
                                    <h4 className="mt-3 text-sm font-semibold text-[#E8F1F8]">
                                      {variant.label}
                                    </h4>
                                    <p className="mt-1.5 text-xs text-[#B7C8D8] leading-relaxed">
                                      {variant.description}
                                    </p>
                                    {variant.specs && variant.specs.length > 0 && (
                                      <ul className="mt-2.5 space-y-1.5 text-[11px] text-[#B7C8D8] leading-snug">
                                        {variant.specs.map((point) => (
                                          <li key={point} className="flex items-start gap-2">
                                            <span
                                              aria-hidden="true"
                                              className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3CC8E8] shrink-0"
                                            />
                                            <span>{point}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => handleEnquire(variant.enquiryName)}
                                    className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-md bg-[#3CC8E8] text-[#06111F] text-xs font-semibold hover:bg-[#5fd4ee] transition-colors whitespace-nowrap"
                                  >
                                    <span>Enquire</span>
                                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </article>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <div className="gold-divider max-w-7xl mx-auto" />

        {/* F) APPLICATIONS */}
        <section id="applications" className="reveal-section py-20 sm:py-24 bg-[#0A1A2D]/45">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9B37E] font-medium mb-3">
                Applications
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#E8F1F8]">
                Engineered for residential, commercial, and plant scale
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {APPLICATIONS.map((app) => (
                <article key={app.title} className="glass-card rounded-xl p-6 flex flex-col">
                  <p className="text-xs tracking-[0.14em] uppercase text-[#3CC8E8] mb-2">
                    {app.scope}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#E8F1F8] mb-3">
                    {app.title}
                  </h3>
                  <p className="text-sm text-[#B7C8D8] leading-relaxed">{app.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="gold-divider max-w-7xl mx-auto" />

        {/* G) WHY CHOOSE SANTEK */}
        <section id="why-choose" className="reveal-section py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9B37E] font-medium mb-3">
                Why Choose <span className="lowercase">santek</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#E8F1F8]">
                Straightforward sourcing from component to system
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_CHOOSE_POINTS.map((point) => (
                <article key={point.number} className="glass-card rounded-xl p-6">
                  <span className="text-xs font-semibold tracking-widest text-[#C9B37E] tabular-nums">
                    {point.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#E8F1F8]">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#B7C8D8] leading-relaxed">
                    {point.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="gold-divider max-w-7xl mx-auto" />

        {/* H) CONTACT / REQUEST A QUOTE */}
        <section id="contact" className="reveal-section py-20 sm:py-24 bg-[#0A1A2D]/45">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9B37E] font-medium mb-3">
                Contact &amp; Enquiries
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#E8F1F8]">
                Request a quote
              </h2>
              <p className="mt-3 text-base text-[#B7C8D8]">
                Select a product or describe your daily water volume, and santek will reply with
                pricing, availability, and sizing guidance.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Quote Form */}
              <div className="lg:col-span-7 glass-card rounded-xl p-6 sm:p-8">
                <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
                  {/* Hidden honeypot field for bot filtering */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company_website">Company Website</label>
                    <input
                      id="company_website"
                      name="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="quote-name" className="block text-sm font-medium text-[#E8F1F8] mb-1.5">
                        Name <span className="text-[#3CC8E8]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="quote-name"
                        name="name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (formErrors.name) setFormErrors((p) => ({ ...p, name: undefined }));
                        }}
                        aria-invalid={Boolean(formErrors.name)}
                        aria-describedby={formErrors.name ? 'quote-name-error' : undefined}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#06111F] border border-[#C9B37E]/30 text-sm text-[#E8F1F8] placeholder:text-[#B7C8D8]/50 focus:border-[#3CC8E8] focus:outline-none"
                      />
                      {formErrors.name && (
                        <p id="quote-name-error" className="mt-1.5 text-xs text-rose-300">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-phone" className="block text-sm font-medium text-[#E8F1F8] mb-1.5">
                        Phone <span className="text-[#3CC8E8]">*</span>
                      </label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        required
                        maxLength={30}
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (formErrors.phone) setFormErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        aria-invalid={Boolean(formErrors.phone)}
                        aria-describedby={formErrors.phone ? 'quote-phone-error' : undefined}
                        placeholder="+[Country] Phone number"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#06111F] border border-[#C9B37E]/30 text-sm text-[#E8F1F8] placeholder:text-[#B7C8D8]/50 focus:border-[#3CC8E8] focus:outline-none"
                      />
                      {formErrors.phone && (
                        <p id="quote-phone-error" className="mt-1.5 text-xs text-rose-300">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="quote-email" className="block text-sm font-medium text-[#E8F1F8] mb-1.5">
                        Email <span className="text-[#3CC8E8]">*</span>
                      </label>
                      <input
                        id="quote-email"
                        name="email"
                        type="email"
                        required
                        maxLength={120}
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (formErrors.email) setFormErrors((p) => ({ ...p, email: undefined }));
                        }}
                        aria-invalid={Boolean(formErrors.email)}
                        aria-describedby={formErrors.email ? 'quote-email-error' : undefined}
                        placeholder="you@company.com"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#06111F] border border-[#C9B37E]/30 text-sm text-[#E8F1F8] placeholder:text-[#B7C8D8]/50 focus:border-[#3CC8E8] focus:outline-none"
                      />
                      {formErrors.email && (
                        <p id="quote-email-error" className="mt-1.5 text-xs text-rose-300">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quote-product" className="block text-sm font-medium text-[#E8F1F8] mb-1.5">
                        Product of interest <span className="text-[#3CC8E8]">*</span>
                      </label>
                      <select
                        id="quote-product"
                        name="product"
                        required
                        value={selectedProduct}
                        onChange={(e) => {
                          setSelectedProduct(e.target.value);
                          if (formErrors.product) setFormErrors((p) => ({ ...p, product: undefined }));
                        }}
                        aria-invalid={Boolean(formErrors.product)}
                        aria-describedby={formErrors.product ? 'quote-product-error' : undefined}
                        className="w-full px-4 py-2.5 rounded-lg bg-[#06111F] border border-[#C9B37E]/30 text-sm text-[#E8F1F8] focus:border-[#3CC8E8] focus:outline-none"
                      >
                        <option value="">Select a product...</option>
                        {allProductOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                        <option value="Custom System / Multiple Products">
                          Custom System / Multiple Products
                        </option>
                      </select>
                      {formErrors.product && (
                        <p id="quote-product-error" className="mt-1.5 text-xs text-rose-300">
                          {formErrors.product}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-message" className="block text-sm font-medium text-[#E8F1F8] mb-1.5">
                      Message <span className="text-[#3CC8E8]">*</span>
                    </label>
                    <textarea
                      id="quote-message"
                      name="message"
                      rows={4}
                      required
                      maxLength={1500}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (formErrors.message) setFormErrors((p) => ({ ...p, message: undefined }));
                      }}
                      aria-invalid={Boolean(formErrors.message)}
                      aria-describedby={formErrors.message ? 'quote-message-error' : undefined}
                      placeholder="Share quantity, required flow rate, raw water source (borewell/municipal), or delivery city..."
                      className="w-full px-4 py-2.5 rounded-lg bg-[#06111F] border border-[#C9B37E]/30 text-sm text-[#E8F1F8] placeholder:text-[#B7C8D8]/50 focus:border-[#3CC8E8] focus:outline-none resize-y"
                    />
                    {formErrors.message && (
                      <p id="quote-message-error" className="mt-1.5 text-xs text-rose-300">
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  {submitStatus.type !== 'idle' && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`rounded-lg px-4 py-3 text-sm border ${
                        submitStatus.type === 'success'
                          ? 'bg-emerald-950/50 border-emerald-400/40 text-emerald-200'
                          : submitStatus.type === 'error'
                          ? 'bg-rose-950/50 border-rose-400/40 text-rose-200'
                          : 'bg-[#06111F] border-[#3CC8E8]/40 text-[#E8F1F8]'
                      }`}
                    >
                      {submitStatus.text}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitStatus.type === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#3CC8E8] text-[#06111F] text-sm font-semibold hover:bg-[#5fd4ee] disabled:opacity-60 transition-colors whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {submitStatus.type === 'submitting' ? 'Sending...' : 'Send Enquiry'}
                      </span>
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#C9B37E]/50 text-sm font-medium text-[#E8F1F8] hover:border-[#3CC8E8] hover:text-[#3CC8E8] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#3CC8E8]" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>

                  <div className="pt-3 border-t border-[#C9B37E]/15 text-xs text-[#B7C8D8] space-y-1.5 leading-relaxed">
                    <p className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#C9B37E] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Privacy note: Your enquiry details are used solely to prepare your quote and
                        respond to your request. No personal data is stored in your browser.
                      </span>
                    </p>
                    <p className="text-[#B7C8D8]/75">
                      Production note: Pair your form service (Formspree / EmailJS) with CAPTCHA
                      verification such as Cloudflare Turnstile or reCAPTCHA and server-side
                      validation before going live.
                    </p>
                  </div>
                </form>
              </div>

              {/* Contact Info & Map Placeholder */}
              <div className="lg:col-span-5 space-y-5">
                <div className="glass-card rounded-xl p-6 space-y-5">
                  <h3 className="font-display text-2xl font-semibold text-[#E8F1F8]">
                    Direct Contact Details
                  </h3>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#3CC8E8] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#C9B37E]">Phone</p>
                        <p className="text-[#E8F1F8] font-medium mt-0.5">{BUSINESS_CONFIG.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#3CC8E8] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#C9B37E]">Email</p>
                        <p className="text-[#E8F1F8] font-medium mt-0.5">{BUSINESS_CONFIG.email}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#3CC8E8] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#C9B37E]">Address</p>
                        <p className="text-[#E8F1F8] mt-0.5">{BUSINESS_CONFIG.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#3CC8E8] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#C9B37E]">
                          Working Hours
                        </p>
                        <p className="text-[#E8F1F8] mt-0.5">{BUSINESS_CONFIG.workingHours}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Google Maps Embed & Direct Location Link */}
                <div className="glass-card rounded-xl p-5">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h3 className="text-sm font-semibold text-[#E8F1F8]">Location Map</h3>
                    <a
                      href={BUSINESS_CONFIG.locationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3CC8E8] hover:text-[#E8F1F8] transition-colors whitespace-nowrap"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  {BUSINESS_CONFIG.mapEmbedUrl ? (
                    <iframe
                      title="santek Location Map"
                      src={BUSINESS_CONFIG.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-56 rounded-lg border border-[#C9B37E]/25"
                    />
                  ) : (
                    <a
                      href={BUSINESS_CONFIG.locationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-56 rounded-lg bg-[#06111F] border border-dashed border-[#C9B37E]/35 flex flex-col items-center justify-center text-center p-5 hover:border-[#3CC8E8] transition-colors"
                    >
                      <MapPin className="w-8 h-8 text-[#3CC8E8] mb-2" aria-hidden="true" />
                      <p className="text-sm font-medium text-[#E8F1F8]">
                        View Location on Google Maps
                      </p>
                      <p className="mt-1 text-xs text-[#B7C8D8] max-w-xs">
                        {BUSINESS_CONFIG.address}
                      </p>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* I) FOOTER */}
      <footer className="border-t border-[#C9B37E]/25 bg-[#06111F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <a href="#home" aria-label="santek Home" className="inline-block">
                <BrandLogo size="footer" />
              </a>
              <p className="mt-4 text-sm text-[#B7C8D8] leading-relaxed max-w-sm">
                SANTEK Kerala distributor for FRP vessels (844–4872), multiport valves, iron
                removal media, commercial &amp; industrial RO membranes, booster pumps, dosing pumps,
                and RO parts.
              </p>
            </div>

            <div className="lg:col-span-2">
              <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C9B37E] mb-4">
                Quick Links
              </h2>
              <ul className="space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-[#B7C8D8] hover:text-[#3CC8E8] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C9B37E] mb-4">
                Product Categories
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                <li>
                  <a href="#products" className="text-[#B7C8D8] hover:text-[#3CC8E8]">
                    FRP Vessels
                  </a>
                </li>
                <li>
                  <a href="#products" className="text-[#B7C8D8] hover:text-[#3CC8E8]">
                    Multiport Valves
                  </a>
                </li>
                <li>
                  <a href="#products" className="text-[#B7C8D8] hover:text-[#3CC8E8]">
                    Iron Removal Media
                  </a>
                </li>
                <li>
                  <a href="#products" className="text-[#B7C8D8] hover:text-[#3CC8E8]">
                    RO Membranes
                  </a>
                </li>
                <li>
                  <a href="#products" className="text-[#B7C8D8] hover:text-[#3CC8E8]">
                    Booster &amp; Dosing Pumps
                  </a>
                </li>
                <li>
                  <a href="#products" className="text-[#B7C8D8] hover:text-[#3CC8E8]">
                    RO Parts &amp; Media
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C9B37E] mb-4">
                Contact
              </h2>
              <ul className="space-y-2 text-sm text-[#B7C8D8]">
                <li>{BUSINESS_CONFIG.phone}</li>
                <li>{BUSINESS_CONFIG.email}</li>
                <li>{BUSINESS_CONFIG.address}</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#C9B37E]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B7C8D8]">
            <p>&copy; {new Date().getFullYear()} santek. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveLegalModal('privacy')}
                className="hover:text-[#3CC8E8] transition-colors underline underline-offset-4"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalModal('terms')}
                className="hover:text-[#3CC8E8] transition-colors underline underline-offset-4"
              >
                Terms
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp & Back to Top controls (compact to fit mobile sticky cap) */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2.5">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#0A1A2D]/95 border border-[#C9B37E]/45 text-[#E8F1F8] hover:border-[#3CC8E8] hover:text-[#3CC8E8] shadow-lg flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-11 h-11 rounded-full bg-[#3CC8E8] text-[#06111F] hover:bg-[#5fd4ee] shadow-lg flex items-center justify-center transition-colors"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>

      <LegalModal
        activeModal={activeLegalModal}
        onClose={() => setActiveLegalModal(null)}
        brandName={BUSINESS_CONFIG.brandName}
        contactEmail={BUSINESS_CONFIG.email}
      />
    </div>
  );
}
