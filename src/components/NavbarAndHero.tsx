import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ASSETS, CONTACT_LINKS } from '../data/showcaseContent';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { label: 'Why Speed', href: '#why-speed' },
  { label: 'Features', href: '#features' },
  { label: 'Compare', href: '#compare' },
  { label: 'Pricing', href: '#pricing' },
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

      {/* Fixed single-row transparent top navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#0A0D12]/92 backdrop-blur-md border-b border-white/[0.14]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          {/* Left brand mark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[-0.02em] text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            <BrandMark className="w-6 h-6 shrink-0" />
            <span>KCG Add-Ons</span>
          </a>

          {/* Centered navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-[#D4D4D8]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={CONTACT_LINKS.mainSite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-[#D4D4D8] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              ← Back to KCG
            </a>
            <a
              href="#pricing"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-white/40 bg-white/[0.06] px-4 py-2 text-[13px] font-medium text-white hover:border-white/65 hover:bg-white/[0.12] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Get Started
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-white/35 bg-white/[0.06] text-white hover:border-white/60 hover:bg-white/[0.12] transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-white/[0.08] bg-[#0A0D12]/98 px-5 pb-6 pt-4 backdrop-blur-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-[#E4E4E7] hover:bg-white/[0.05] hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="my-3 h-px bg-white/[0.09]" />
              <a
                href={CONTACT_LINKS.mainSite}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
              >
                ← Back to KCG
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors"
              >
                Get Started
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
          {/* Top readability scrim + warm copper twilight atmosphere + seamless obsidian bottom fade */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,13,18,0.72) 0%, rgba(14,20,30,0.48) 38%, rgba(10,13,18,0.28) 60%, rgba(10,13,18,0.85) 85%, #0A0D12 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 42% at 50% 34%, rgba(10,13,18,0.52) 0%, rgba(10,13,18,0) 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A0D12] via-[#0A0D12]/90 to-transparent"
          />
        </div>

        {/* Hero core copy — positioned in upper twilight sky above copper horizon matching cinematic reference */}
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-start px-5 pt-28 pb-20 text-center sm:px-8 sm:pt-36">
          <h1 className="heading-tight text-[clamp(2.4rem,5.4vw,4.35rem)] font-medium leading-[1.06] text-white">
            Never lose a job{' '}
            <br />
            to a missed call.
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#E4E4E7] sm:text-base">
            KCG Consulting&apos;s two optional automation add-ons answer after-hours leads in seconds and organize every text, email, and quote in one calm workspace.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#how-it-works"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-[#0A0D12] shadow-sm hover:bg-white/90 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Explore the Add-Ons
            </a>
          </div>
        </div>

        {/* Bottom-pinned scroll indicator */}
        <div className="relative z-10 flex flex-col items-center pb-8 sm:pb-10">
          <a
            href="#why-speed"
            className="group inline-flex flex-col items-center gap-2 text-[#A1A1AA] hover:text-white transition-colors"
            aria-label="Scroll to discover why speed matters"
          >
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em]">
              Scroll to discover
            </span>
            <ChevronDown
              className="h-4 w-4 text-[#A1A1AA] group-hover:text-white animate-gentle-chevron"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>
    </div>
  );
};
