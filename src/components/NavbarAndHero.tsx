import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';
import { ASSETS, CONTACT_LINKS } from '../data/showcaseContent';
import { BrandMark, Eyebrow } from './BrandMark';

const NAV_LINKS = [
  { label: 'The Data', href: '#the-data' },
  { label: 'Choose Your Path', href: '#choose-path' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const NavbarAndHero: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isScrolled || mobileMenuOpen
            ? 'border-b border-white/[0.12] bg-[#0A0D12]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#0A0D12]/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold text-white"
          >
            <BrandMark className="h-7 w-7" />
            <span>{CONTACT_LINKS.guideName}</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#D4D4D8] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={CONTACT_LINKS.mainSite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to KCG</span>
            </a>
            <a
              href="#contact-check"
              className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-white/25 bg-white/[0.06] px-4 text-xs font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/[0.12]"
            >
              Free 15-Min Check
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/[0.05] text-white md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-white/[0.12] bg-[#0A0D12]/98 px-4 pb-6 pt-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#E4E4E7] hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2.5 border-t border-white/[0.1] pt-3">
                <a
                  href={CONTACT_LINKS.mainSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-3 text-sm font-medium text-[#D4D4D8] hover:bg-white/[0.06] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to KCG</span>
                </a>
                <a
                  href="#contact-check"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white px-4 text-sm font-semibold text-[#0A0D12]"
                >
                  Free 15-Min Check
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      <section
        id="top"
        className="dusk-fallback-hero relative flex min-h-[90vh] items-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20"
      >
        {/* UHD Pacific Northwest dusk ridge backdrop */}
        <img
          src={ASSETS.heroDusk}
          alt="Dusk mountain ridge across the Pacific Northwest sky fading into deep obsidian"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-60"
        />

        {/* Dual-path atmospheric dusk vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 48% at 20% 24%, rgba(194,94,44,0.22) 0%, transparent 70%), radial-gradient(52% 46% at 82% 28%, rgba(37,99,235,0.22) 0%, transparent 72%), linear-gradient(180deg, rgba(10,13,18,0.52) 0%, rgba(10,13,18,0.68) 62%, #0A0D12 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Eyebrow>Southern Oregon Practical AI Field Guide</Eyebrow>

            <h1 className="heading-tight mt-5 text-4xl font-bold text-white sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
              See what AI actually does for a small business—and what you can safely skip.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
              Real cited data, visual breakdowns, and two clear paths—whether you want to train your
              team on AI today or have KCG build your website and automated lead system.
            </p>

            {/* Dual-path CTA row */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#choose-path"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#0A0D12] transition-colors hover:bg-white/90"
              >
                <span>Choose Your Path</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#the-data"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#0A0D12]/65 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-[#12161E]/85"
              >
                <span>Explore the Data</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Subtle dual-path visual preview bar */}
            <div className="mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href="#choose-path"
                className="group flex items-center gap-3 rounded-xl border border-[#C25E2C]/35 bg-[#12161E]/75 px-4 py-3 backdrop-blur-sm transition-colors hover:border-[#E07A48]/70"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E07A48] shadow-[0_0_10px_rgba(224,122,72,0.8)]"
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-[#E07A48]">
                    Path 1 · Ember Copper
                  </span>
                  <span className="block truncate text-xs text-[#D4D4D8]">
                    AI Team Training &amp; Monthly Advisory
                  </span>
                </span>
              </a>

              <a
                href="#choose-path"
                className="group flex items-center gap-3 rounded-xl border border-[#38BDF8]/35 bg-[#12161E]/75 px-4 py-3 backdrop-blur-sm transition-colors hover:border-[#38BDF8]/70"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-[#38BDF8]">
                    Path 2 · Alpine Blue
                  </span>
                  <span className="block truncate text-xs text-[#D4D4D8]">
                    Done-For-You Websites &amp; Automation
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
