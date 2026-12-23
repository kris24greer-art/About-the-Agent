import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { ASSETS, CONTACT_LINKS } from '../data/showcaseContent';
import { BrandMark, Eyebrow } from './BrandMark';

const NAV_ITEMS = [
  { label: 'The Data', href: '#the-data' },
  { label: 'What Do I Need?', href: '#fit-check' },
  { label: '4 Levels of AI', href: '#ai-spectrum' },
  { label: 'Use vs. Skip', href: '#use-or-skip' },
  { label: 'Training & Add-Ons', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const NavbarAndHero: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0A0D12]"
      >
        Skip to main content
      </a>

      {/* Fixed single-row top navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#0A0D12]/92 backdrop-blur-md border-b border-white/[0.14]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          {/* Left brand mark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[-0.02em] text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            <BrandMark className="w-6 h-6 shrink-0" />
            <span>KCG AI Field Guide</span>
          </a>

          {/* Centered navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 text-[13px] font-medium text-[#D4D4D8]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 hover:text-white hover:underline hover:underline-offset-4 transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden xl:flex items-center gap-4 shrink-0">
            <a
              href={CONTACT_LINKS.mainSite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-[#D4D4D8] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              ← Back to KCG
            </a>
            <a
              href="#contact-check"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/40 bg-white/[0.06] px-4 py-2 text-[13px] font-medium text-white hover:border-white/65 hover:bg-white/[0.12] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Free 15-Min Check
            </a>
          </div>

          {/* Mobile / tablet menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex xl:hidden h-11 w-11 items-center justify-center rounded-lg border border-white/35 bg-white/[0.06] text-white hover:border-white/60 hover:bg-white/[0.12] transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="xl:hidden border-t border-white/[0.12] bg-[#0A0D12]/98 px-5 pb-6 pt-4 backdrop-blur-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-[#E4E4E7] hover:bg-white/[0.06] hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="my-3 h-px bg-white/[0.12]" />
              <a
                href={CONTACT_LINKS.mainSite}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#D4D4D8] hover:text-white transition-colors"
              >
                ← Back to KCG
              </a>
              <a
                href="#contact-check"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#B35224] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C25E2C] transition-colors"
              >
                Free 15-Min Check
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Full-bleed atmospheric dusk landscape hero */}
      <section
        id="top"
        className="relative isolate flex min-h-[92vh] sm:min-h-screen w-full flex-col justify-between overflow-x-clip dusk-fallback-hero"
      >
        {/* Background photography layer */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          {!heroImgFailed && (
            <img
              src={ASSETS.heroDusk}
              alt=""
              aria-hidden="true"
              width={1376}
              height={768}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover object-center opacity-90"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,13,18,0.76) 0%, rgba(14,20,30,0.52) 38%, rgba(10,13,18,0.34) 60%, rgba(10,13,18,0.88) 85%, #0A0D12 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 72% 48% at 50% 36%, rgba(10,13,18,0.6) 0%, rgba(10,13,18,0) 78%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A0D12] via-[#0A0D12]/90 to-transparent"
          />
        </div>

        {/* Hero core copy */}
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pt-28 pb-16 text-center sm:px-8 sm:pt-32">
          <Eyebrow label="KCG CONSULTING · PRACTICAL AI GUIDE" align="center" />
          <h1 className="heading-tight mt-5 max-w-3xl text-[clamp(2.15rem,4.6vw,3.75rem)] font-medium leading-[1.08] text-white">
            See what AI actually does for a small business—and what you can safely skip.
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[#E4E4E7] sm:text-base">
            No hype, no bloated software stacks. Real cited data, hands-on tools from a personal AI assistant for every worker up to full automated growth systems, and plain-English local guidance.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#fit-check"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#B35224] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#C25E2C] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Take the 30-Second Fit Check</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#ai-spectrum"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/40 bg-[#0A0D12]/60 px-6 py-2.5 text-sm font-medium text-white backdrop-blur-sm hover:border-white/65 hover:bg-[#0A0D12]/80 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Explore the 4 Levels of AI
            </a>
          </div>
        </div>

        {/* Bottom-pinned scroll indicator */}
        <div className="relative z-10 flex flex-col items-center pb-8 sm:pb-10">
          <a
            href="#the-data"
            className="group inline-flex flex-col items-center gap-2 text-[#D4D4D8] hover:text-white transition-colors"
            aria-label="Scroll to see the verified 2025-2026 data"
          >
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em]">
              Scroll to the data
            </span>
            <ChevronDown
              className="h-4 w-4 text-[#D4D4D8] group-hover:text-white animate-gentle-chevron"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>
    </div>
  );
};
