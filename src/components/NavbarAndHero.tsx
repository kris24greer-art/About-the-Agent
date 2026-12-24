import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Globe, Menu, Users, X } from 'lucide-react';
import { CONTACT_LINKS } from '../data/showcaseContent';
import type { GuidePathId } from '../utils/showcaseLogic';
import { BrandMark } from './BrandMark';
import { HeroCanvas3D } from './HeroCanvas3D';

const NAV_LINKS = [
  { label: 'The Data', href: '#the-data' },
  { label: 'Paths', href: '#choose-path' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

const CAPABILITY_TICKER = [
  'AI TEAM TRAINING',
  'INSTANT LEAD REPLY',
  'OPERATIONS AUTOPILOT',
] as const;

interface NavbarAndHeroProps {
  activePath: GuidePathId;
  onSelectPath: (path: GuidePathId, scrollTargetId?: 'choose-path' | 'path-journey') => void;
}

export const NavbarAndHero: React.FC<NavbarAndHeroProps> = ({ activePath, onSelectPath }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const intervalId = window.setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % CAPABILITY_TICKER.length);
    }, 3200);
    return () => window.clearInterval(intervalId);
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

      {/* Strata Voxel–Inspired Floating Translucent Pill Navbar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <div className="pointer-events-auto mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 rounded-full border border-white/12 bg-[#0B0D12]/90 px-3.5 shadow-[0_14px_40px_rgba(0,0,0,0.62)] sm:px-5">
          {/* Left: Geometric KCG Mark + Title */}
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-[#EDEBE6]"
          >
            <BrandMark className="h-7 w-7 shrink-0" />
            <span>{CONTACT_LINKS.guideName}</span>
          </a>

          {/* Center: Cycling Capability Ticker + Clean Nav Links */}
          <div className="hidden items-center gap-5 md:flex">
            <div
              aria-live="polite"
              className="hidden items-center gap-2 border-r border-white/12 pr-5 text-[11px] font-semibold tracking-[0.12em] text-[#D4D4D8] xl:inline-flex"
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E07A48] shadow-[0_0_8px_rgba(224,122,72,0.85)]"
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">
                <span className="mr-1 text-[#E07A48]" aria-hidden="true">
                  →
                </span>
                {CAPABILITY_TICKER[tickerIndex]}
              </span>
            </div>

            <nav aria-label="Primary navigation" className="flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap text-xs font-medium tracking-[0.02em] text-[#D4D4D8] transition-colors hover:text-white lg:text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right: Back to KCG + Solid Copper Pill CTA */}
          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <a
              href={CONTACT_LINKS.mainSite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Back to KCG</span>
            </a>
            <a
              href="#contact-check"
              className="inline-flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-full bg-[#B85426] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#C85E2C]"
            >
              Free 15-Min Check
            </a>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Floating Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="pointer-events-auto mx-auto mt-2 max-w-7xl rounded-2xl border border-white/14 bg-[#0B0D12]/98 px-4 pb-5 pt-3 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#E4E4E7] hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2.5 border-t border-white/[0.1] pt-3">
                <a
                  href={CONTACT_LINKS.mainSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3 text-sm font-medium text-[#D4D4D8] hover:bg-white/[0.06] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to KCG</span>
                </a>
                <a
                  href="#contact-check"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#B85426] px-4 text-sm font-semibold text-white"
                >
                  Free 15-Min Check
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Framed Dark Obsidian Portal Hero (Cubo + Alter + Nocturno fusion) */}
      <section
        id="top"
        className="relative bg-[#07080A] px-3 pb-6 pt-20 select-none sm:px-5 sm:pb-8 sm:pt-22 lg:px-7"
      >
        <div className="relative mx-auto flex min-h-[calc(100vh-6.75rem)] max-w-[1400px] cursor-grab flex-col justify-between overflow-hidden rounded-[22px] border border-white/10 bg-[#07080A] px-5 py-7 shadow-[0_32px_90px_rgba(0,0,0,0.8)] active:cursor-grabbing sm:rounded-[28px] sm:px-10 sm:py-9 lg:px-14 lg:py-11">
          {/* Subtle atmospheric studio vignette inside the dark obsidian portal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(62% 72% at 72% 48%, rgba(25, 32, 46, 0.42) 0%, rgba(7, 8, 10, 0.96) 76%), radial-gradient(45% 45% at 18% 82%, rgba(194, 94, 44, 0.08) 0%, transparent 70%)',
            }}
          />

          {/* Four Whisper-Thin 14px Copper/Slate Corner Viewfinder Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-4 z-20 h-[14px] w-[14px] border-l border-t border-[#E07A48]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-4 z-20 h-[14px] w-[14px] border-r border-t border-white/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 z-20 h-[14px] w-[14px] border-b border-l border-white/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 z-20 h-[14px] w-[14px] border-b border-r border-[#38BDF8]/65"
          />

          {/* Real-Time Sculpted 3D Liquid-Obsidian Orb Centerpiece */}
          <HeroCanvas3D className="z-10" />

          {/* Top Editorial Bar inside Portal: Eyebrow Left + Concise Studio Statement Top-Right */}
          <div className="relative z-20 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E07A48]">
              (00) — KCG CONSULTING · PRACTICAL AI FIELD GUIDE
            </p>

            <div className="max-w-sm sm:text-right">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4D4D8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                <span>2 PATHS · CHOOSE YOUR PACE</span>
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#C8C8CE] sm:text-sm">
                Plain-English AI tools and team training for Southern Oregon businesses—real cited
                data, zero hype.
              </p>
            </div>
          </div>

          {/* Center-Left Oversized Overlapping Display Headline with Optical Focus-Pull Entrance */}
          <div className="relative z-20 my-10 max-w-4xl sm:my-12 lg:my-14">
            <h1 className="hero-focus-pull text-5xl font-bold leading-[0.92] tracking-[-0.045em] text-[#EDEBE6] sm:text-7xl lg:text-[88px]">
              <span className="block">PRACTICAL AI</span>
              <span className="block">WITH REAL</span>
              <span className="hero-outline-word block select-none">GRAVITY.</span>
            </h1>
          </div>

          {/* Clean Bottom Edge: Dual Pill CTAs + Minimal Circular Scroll Cue */}
          <div className="relative z-20 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectPath('path1', 'choose-path')}
                aria-pressed={activePath === 'path1'}
                className={`inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap rounded-full border px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  activePath === 'path1'
                    ? 'border-[#E07A48]/80 bg-[#B85426] text-white shadow-[0_8px_28px_rgba(194,94,44,0.35)]'
                    : 'border-white/20 bg-[#11151E]/90 text-[#EDEBE6] hover:border-[#E07A48]/65 hover:bg-[#191E2A]'
                }`}
              >
                <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Path 1: AI Team Training</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectPath('path2', 'choose-path')}
                aria-pressed={activePath === 'path2'}
                className={`inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap rounded-full border px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  activePath === 'path2'
                    ? 'border-[#38BDF8]/80 bg-[#1D4ED8] text-white shadow-[0_8px_28px_rgba(56,189,248,0.28)]'
                    : 'border-white/20 bg-[#11151E]/90 text-[#EDEBE6] hover:border-[#38BDF8]/65 hover:bg-[#191E2A]'
                }`}
              >
                <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Path 2: Websites &amp; Automation</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <a
              href="#editorial-manifesto"
              aria-label="Scroll to the practical AI manifesto"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full border border-white/18 bg-[#0E1118]/90 text-[#EDEBE6] transition-colors hover:border-[#E07A48]/70 hover:text-[#E07A48]"
            >
              <ArrowDown className="animate-gentle-chevron h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
