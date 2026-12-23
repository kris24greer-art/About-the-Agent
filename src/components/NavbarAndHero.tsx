import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Globe, Menu, Users, X } from 'lucide-react';
import { ASSETS, CONTACT_LINKS } from '../data/showcaseContent';
import type { GuidePathId } from '../utils/showcaseLogic';
import { BrandMark, Eyebrow } from './BrandMark';
import { HeroCanvas3D } from './HeroCanvas3D';

const NAV_LINKS = [
  { label: 'The Data', href: '#the-data' },
  { label: 'Choose Your Path', href: '#choose-path' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

interface NavbarAndHeroProps {
  activePath: GuidePathId;
  onSelectPath: (path: GuidePathId, scrollTargetId?: 'choose-path' | 'path-journey') => void;
}

export const NavbarAndHero: React.FC<NavbarAndHeroProps> = ({ activePath, onSelectPath }) => {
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
            ? 'border-b border-white/[0.12] bg-[#0A0D12]/95'
            : 'border-b border-transparent bg-gradient-to-b from-[#0A0D12]/85 to-transparent'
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
            className="border-t border-white/[0.12] bg-[#0A0D12] px-4 pb-6 pt-4 md:hidden"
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
        className="dusk-fallback-hero relative flex min-h-[90vh] select-none cursor-grab items-center overflow-hidden pt-20 pb-16 active:cursor-grabbing sm:pt-24 sm:pb-20"
      >
        {/* UHD Pacific Northwest dusk ridge backdrop */}
        <img
          src={ASSETS.heroDusk}
          alt="Dusk mountain ridge across the Pacific Northwest sky fading into deep obsidian"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />

        {/* Deep vignette shadow layer blending backdrop with WebGL 3D depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(54% 48% at 18% 26%, rgba(194,94,44,0.22) 0%, transparent 72%), radial-gradient(50% 46% at 84% 28%, rgba(37,99,235,0.22) 0%, transparent 72%), linear-gradient(180deg, rgba(10,13,18,0.52) 0%, rgba(10,13,18,0.62) 64%, #0A0D12 100%)',
          }}
        />

        {/* Hyper-realistic interactive 3D WebGL sculpture (graceful static fallback on reduced motion / no WebGL) */}
        <HeroCanvas3D className="opacity-95" />

        {/* Left text legibility shadow gradient over canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,13,18,0.84) 0%, rgba(10,13,18,0.52) 48%, rgba(10,13,18,0.08) 100%)',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Eyebrow>Southern Oregon Practical AI Field Guide</Eyebrow>

            <h1 className="heading-tight mt-5 text-4xl font-bold text-white sm:text-5xl lg:text-[3.55rem] lg:leading-[1.06]">
              See what AI actually does for a small business—and what you can safely skip.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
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
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#0A0D12]/85 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-[#12161E]"
              >
                <span>Explore the Data</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Interactive Hero Path Preview Cards — wired to select path & scroll to #choose-path */}
            <div className="mt-11 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onSelectPath('path1', 'choose-path')}
                aria-pressed={activePath === 'path1'}
                className={`group flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                  activePath === 'path1'
                    ? 'border-[#E07A48] bg-[#161A24]/92'
                    : 'border-[#C25E2C]/40 bg-[#12161E]/88 hover:border-[#E07A48]/80'
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E07A48]/40 bg-[#1B1310] text-[#E07A48]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-[#E07A48]">
                    Path 1 · AI Team Training
                  </span>
                  <span className="block truncate text-xs text-[#D4D4D8]">
                    Paid business AI &amp; monthly advisory
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectPath('path2', 'choose-path')}
                aria-pressed={activePath === 'path2'}
                className={`group flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                  activePath === 'path2'
                    ? 'border-[#38BDF8] bg-[#141A26]/92'
                    : 'border-[#38BDF8]/40 bg-[#12161E]/88 hover:border-[#38BDF8]/80'
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/40 bg-[#0D1A2B] text-[#38BDF8]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-[#38BDF8]">
                    Path 2 · Websites &amp; Automation
                  </span>
                  <span className="block truncate text-xs text-[#D4D4D8]">
                    Instant lead reply &amp; visual funnel
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
