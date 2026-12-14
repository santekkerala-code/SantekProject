import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowDownToLine,
  ChevronRight,
  Droplets,
  FlaskConical,
  Gauge,
  Layers,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';

interface IronMediaSectionProps {
  onRequestQuote: () => void;
  whatsappUrl: string;
}

interface CalloutItem {
  id: string;
  text: string;
  cssVar: string;
  icon: React.ReactNode;
}

const LEFT_CALLOUTS: CalloutItem[] = [
  {
    id: 'left-1',
    text: 'Removes Iron, Manganese, Hydrogen Sulfide & Heavy Metals',
    cssVar: '--c1',
    icon: <Droplets className="w-4 h-4 text-[#3CC8E8] shrink-0" aria-hidden="true" />,
  },
  {
    id: 'left-2',
    text: 'Black granules, 0.6 to 1.4 mm particle size',
    cssVar: '--c3',
    icon: <Layers className="w-4 h-4 text-[#C9B37E] shrink-0" aria-hidden="true" />,
  },
  {
    id: 'left-3',
    text: 'pH range 6.2 to 8.5',
    cssVar: '--c5',
    icon: <FlaskConical className="w-4 h-4 text-[#3CC8E8] shrink-0" aria-hidden="true" />,
  },
];

const RIGHT_CALLOUTS: CalloutItem[] = [
  {
    id: 'right-1',
    text: 'Service flow rate: 6 to 34 m³/hr/m²',
    cssVar: '--c2',
    icon: <Gauge className="w-4 h-4 text-[#3CC8E8] shrink-0" aria-hidden="true" />,
  },
  {
    id: 'right-2',
    text: 'Min. bed depth: 650 mm',
    cssVar: '--c4',
    icon: <ArrowDownToLine className="w-4 h-4 text-[#C9B37E] shrink-0" aria-hidden="true" />,
  },
  {
    id: 'right-3',
    text: 'Does not break down under high pressure & flow rates',
    cssVar: '--c6',
    icon: <Activity className="w-4 h-4 text-[#3CC8E8] shrink-0" aria-hidden="true" />,
  },
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export const IronMediaSection: React.FC<IronMediaSectionProps> = ({
  onRequestQuote,
  whatsappUrl,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [bagFailed, setBagFailed] = useState(false);
  const [visibleBlocks, setVisibleBlocks] = useState<Record<string, boolean>>({});

  // Desktop scroll-driven progress (--p1, --p2, and staggered callout vars)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 768px)');

    const setAllVars = (
      p1: number,
      p2: number,
      c1: number,
      c2: number,
      c3: number,
      c4: number,
      c5: number,
      c6: number,
      cApp: number
    ) => {
      section.style.setProperty('--p1', p1.toFixed(4));
      section.style.setProperty('--p2', p2.toFixed(4));
      section.style.setProperty('--c1', c1.toFixed(4));
      section.style.setProperty('--c2', c2.toFixed(4));
      section.style.setProperty('--c3', c3.toFixed(4));
      section.style.setProperty('--c4', c4.toFixed(4));
      section.style.setProperty('--c5', c5.toFixed(4));
      section.style.setProperty('--c6', c6.toFixed(4));
      section.style.setProperty('--c-app', cApp.toFixed(4));
    };

    const showEverything = () => {
      setAllVars(1, 1, 1, 1, 1, 1, 1, 1, 1);
    };

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (reducedMotionQuery.matches || !desktopQuery.matches) {
        showEverything();
        return;
      }

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const entryOffset = vh * 0.35;
      const maxTravel = Math.max(section.offsetHeight - vh, 1);
      const raw = clamp01((entryOffset - rect.top) / (maxTravel + entryOffset));

      // Stage 1 (--p1): bag fades in, rises ~60px, scales 0.94 -> 1
      const p1 = clamp01(raw / 0.36);
      // Stage 2 (--p2): callouts stagger in, connectors draw, bottom bar slides up last
      const p2 = clamp01((raw - 0.32) / 0.54);

      const c1 = clamp01(p2 / 0.32);
      const c2 = clamp01((p2 - 0.1) / 0.32);
      const c3 = clamp01((p2 - 0.22) / 0.32);
      const c4 = clamp01((p2 - 0.34) / 0.32);
      const c5 = clamp01((p2 - 0.46) / 0.32);
      const c6 = clamp01((p2 - 0.58) / 0.32);
      const cApp = clamp01((p2 - 0.72) / 0.28);

      setAllVars(p1, p2, c1, c2, c3, c4, c5, c6, cApp);
    };

    const onScrollOrResize = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    reducedMotionQuery.addEventListener('change', onScrollOrResize);
    desktopQuery.addEventListener('change', onScrollOrResize);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      reducedMotionQuery.removeEventListener('change', onScrollOrResize);
      desktopQuery.removeEventListener('change', onScrollOrResize);
    };
  }, []);

  // Mobile (<768px) one-time fade-up IntersectionObserver
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const blocks = Array.from(section.querySelectorAll<HTMLElement>('[data-iron-block]'));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    if (prefersReduced || isDesktop) {
      const allVisible: Record<string, boolean> = {};
      blocks.forEach((el) => {
        const key = el.dataset.ironBlock;
        if (key) allVisible[key] = true;
      });
      setVisibleBlocks(allVisible);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = (entry.target as HTMLElement).dataset.ironBlock;
            if (key) {
              setVisibleBlocks((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    blocks.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const mobileFadeClass = (key: string) =>
    `max-md:transition-[opacity,transform] max-md:duration-500 max-md:ease-out motion-reduce:!transition-none motion-reduce:!opacity-100 motion-reduce:!translate-x-0 motion-reduce:!translate-y-0 motion-reduce:!scale-100 ${
      visibleBlocks[key]
        ? 'max-md:opacity-100 max-md:translate-y-0'
        : 'max-md:opacity-0 max-md:translate-y-5'
    }`;

  return (
    <section
      id="iron-media"
      ref={sectionRef}
      aria-labelledby="iron-media-heading"
      className="relative z-10 -mt-8 pt-10 pb-16 md:pt-0 md:pb-0 md:h-[260vh] bg-[#06111F] rounded-t-[32px] md:rounded-t-[48px] border-t border-[#C9B37E]/25 shadow-[0_-24px_60px_rgba(6,17,31,0.95)] overflow-x-clip"
    >
      <div className="md:sticky md:top-0 md:h-[100svh] md:flex md:flex-col md:justify-center md:pt-20 md:pb-6 md:overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto">
            <h2
              id="iron-media-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[40px] font-semibold text-[#E8F1F8] leading-tight"
            >
              Premium Iron Removal Media
            </h2>
            <p className="mt-2 text-xs sm:text-sm tracking-[0.06em] text-[#C9B37E] font-medium">
              Catalytic media for water iron content removal | Silica sand coated with manganese dioxide
            </p>
          </div>

          {/* Stage: Bag + Left/Right Callouts + Connectors */}
          <div className="mt-7 md:mt-6 lg:mt-8 grid grid-cols-1 md:grid-cols-[1fr_240px_1fr] lg:grid-cols-[1fr_300px_1fr] xl:grid-cols-[1fr_340px_1fr] gap-4 md:gap-6 lg:gap-8 items-center">
            {/* Center Bag (appears first on mobile, center on desktop) */}
            <div
              data-iron-block="bag"
              className={`order-1 md:order-2 relative flex items-center justify-center py-2 md:py-0 ${mobileFadeClass(
                'bag'
              )} md:transition-none md:opacity-[var(--p1,1)] md:translate-y-[calc((1-var(--p1,1))*60px)] md:scale-[calc(0.94+var(--p1,1)*0.06)]`}
            >
              {/* Soft cyan radial glow behind the bag */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-56 h-56 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full bg-[radial-gradient(circle,rgba(60,200,232,0.28)_0%,rgba(60,200,232,0.09)_46%,transparent_72%)] blur-xl md:opacity-[var(--p1,1)]"
              />

              {!bagFailed ? (
                <img
                  src="assets/iron-bag.webp"
                  alt="SANTEK Kerala Premium Iron Removal Media 25 kg bag for water iron removal in Kerala"
                  referrerPolicy="no-referrer"
                  onError={() => setBagFailed(true)}
                  className="relative z-10 h-56 sm:h-64 md:h-[38svh] lg:h-[42svh] max-h-[380px] w-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
                />
              ) : (
                <div className="relative z-10 w-48 h-64 rounded-xl bg-[#0A1A2D] border border-[#C9B37E]/30 flex flex-col items-center justify-center p-5 text-center">
                  <ShieldCheck className="w-10 h-10 text-[#3CC8E8] mb-3" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-[#E8F1F8]">
                    santek Iron Removal Media
                  </p>
                  <p className="mt-1 text-xs text-[#B7C8D8]">25 kg Bag</p>
                </div>
              )}
            </div>

            {/* Left Callouts (3) */}
            <div className="order-2 md:order-1 flex flex-col gap-3 lg:gap-4">
              {LEFT_CALLOUTS.map((item, idx) => (
                <div
                  key={item.id}
                  data-iron-block={item.id}
                  style={
                    {
                      transitionDelay: `${(idx + 1) * 70}ms`,
                      '--item-p': `var(${item.cssVar}, 1)`,
                    } as React.CSSProperties
                  }
                  className={`relative rounded-xl bg-[#0A1A2D]/85 border border-[#C9B37E]/25 px-4 py-3 sm:py-3.5 flex items-center gap-3 backdrop-blur-md ${mobileFadeClass(
                    item.id
                  )} md:transition-none md:opacity-[var(--item-p,1)] md:translate-x-[calc((1-var(--item-p,1))*-36px)]`}
                >
                  <span className="w-8 h-8 rounded-lg bg-[#06111F] border border-[#C9B37E]/25 flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <p className="text-sm font-medium text-[#E8F1F8] leading-snug">{item.text}</p>

                  {/* Thin cyan connector line to the bag */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 16"
                    className="hidden md:block absolute -right-7 lg:-right-9 top-1/2 -translate-y-1/2 w-7 lg:w-9 h-4 pointer-events-none"
                  >
                    <path
                      d="M0 8 L31 8"
                      fill="none"
                      stroke="#3CC8E8"
                      strokeOpacity="0.8"
                      strokeWidth="1.5"
                      pathLength={1}
                      strokeDasharray={1}
                      className="motion-reduce:![stroke-dashoffset:0] md:[stroke-dashoffset:calc(1-var(--item-p,1))]"
                    />
                    <circle
                      cx="32"
                      cy="8"
                      r="2.2"
                      fill="#3CC8E8"
                      className="motion-reduce:!opacity-100 md:opacity-[var(--item-p,1)]"
                    />
                  </svg>
                </div>
              ))}
            </div>

            {/* Right Callouts (3) */}
            <div className="order-3 flex flex-col gap-3 lg:gap-4">
              {RIGHT_CALLOUTS.map((item, idx) => (
                <div
                  key={item.id}
                  data-iron-block={item.id}
                  style={
                    {
                      transitionDelay: `${(idx + 4) * 70}ms`,
                      '--item-p': `var(${item.cssVar}, 1)`,
                    } as React.CSSProperties
                  }
                  className={`relative rounded-xl bg-[#0A1A2D]/85 border border-[#C9B37E]/25 px-4 py-3 sm:py-3.5 flex items-center gap-3 backdrop-blur-md ${mobileFadeClass(
                    item.id
                  )} md:transition-none md:opacity-[var(--item-p,1)] md:translate-x-[calc((1-var(--item-p,1))*36px)]`}
                >
                  {/* Thin cyan connector line to the bag */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 36 16"
                    className="hidden md:block absolute -left-7 lg:-left-9 top-1/2 -translate-y-1/2 w-7 lg:w-9 h-4 pointer-events-none"
                  >
                    <path
                      d="M36 8 L5 8"
                      fill="none"
                      stroke="#3CC8E8"
                      strokeOpacity="0.8"
                      strokeWidth="1.5"
                      pathLength={1}
                      strokeDasharray={1}
                      className="motion-reduce:![stroke-dashoffset:0] md:[stroke-dashoffset:calc(1-var(--item-p,1))]"
                    />
                    <circle
                      cx="4"
                      cy="8"
                      r="2.2"
                      fill="#3CC8E8"
                      className="motion-reduce:!opacity-100 md:opacity-[var(--item-p,1)]"
                    />
                  </svg>

                  <span className="w-8 h-8 rounded-lg bg-[#06111F] border border-[#C9B37E]/25 flex items-center justify-center shrink-0">
                    {item.icon}
                  </span>
                  <p className="text-sm font-medium text-[#E8F1F8] leading-snug tabular-nums">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Applications Bar + Two Buttons */}
          <div
            data-iron-block="bottom-bar"
            style={{ transitionDelay: '160ms' }}
            className={`mt-6 md:mt-6 lg:mt-8 flex flex-col items-center gap-4 ${mobileFadeClass(
              'bottom-bar'
            )} md:transition-none md:opacity-[var(--c-app,1)] md:translate-y-[calc((1-var(--c-app,1))*28px)]`}
          >
            <div className="w-full max-w-4xl rounded-xl bg-[#0A1A2D]/85 border border-[#C9B37E]/25 px-5 py-3 text-center">
              <p className="text-xs sm:text-sm text-[#B7C8D8] leading-relaxed">
                <span className="text-[#C9B37E] font-semibold">Applications:</span>{' '}
                Portable Water Treatment | Iron Removal for Water Kerala | Pre-treatment for
                Commercial &amp; Industrial RO Plants
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={onRequestQuote}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#3CC8E8] text-[#06111F] text-sm font-semibold hover:bg-[#5fd4ee] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3CC8E8]"
              >
                <span>Request a Quote</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg border border-[#C9B37E]/55 bg-[#0A1A2D]/80 text-[#E8F1F8] text-sm font-medium hover:border-[#3CC8E8] hover:text-[#3CC8E8] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#3CC8E8]"
              >
                <MessageCircle className="w-4 h-4 text-[#3CC8E8]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
