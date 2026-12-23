import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { ASSETS, CONTACT_LINKS } from '../data/showcaseContent';
import { BrandMark } from './BrandMark';
import type { LegalTabId } from './LegalModal';

interface ClosingCtaAndFooterProps {
  onOpenLegal: (tab: LegalTabId, triggerEl: HTMLButtonElement | null) => void;
}

export const ClosingCtaAndFooter: React.FC<ClosingCtaAndFooterProps> = ({
  onOpenLegal,
}) => {
  const [ctaImgFailed, setCtaImgFailed] = useState(false);

  return (
    <div className="mt-8">
      {/* SECTION 10: Atmospheric Closing CTA Banner */}
      <section
        aria-labelledby="closing-cta-heading"
        className="mx-auto max-w-5xl px-5 pb-20 sm:px-8 sm:pb-24"
      >
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.11] dusk-fallback-hero px-7 py-14 sm:px-12 sm:py-16">
          {!ctaImgFailed && (
            <img
              src={ASSETS.ctaDusk}
              alt=""
              aria-hidden="true"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setCtaImgFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,13,18,0.92) 0%, rgba(10,13,18,0.72) 52%, rgba(10,13,18,0.38) 100%)',
            }}
          />

          <div className="relative z-10 max-w-2xl">
            <h2
              id="closing-cta-heading"
              className="heading-tight text-[clamp(1.75rem,3.3vw,2.65rem)] font-medium leading-[1.12] text-white"
            >
              The calls don&apos;t stop.{' '}
              <br />
              Neither does your front desk.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#D4D4D8] sm:text-[15px]">
              Have a quick 15-minute chat with Kris to see which add-on fits your call volume and pairs cleanly with your site.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_LINKS.phoneHref}
                aria-label={`Call KCG Consulting at ${CONTACT_LINKS.phoneDisplay}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#A4471B]" aria-hidden="true" />
                <span>Talk With Kris — {CONTACT_LINKS.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_LINKS.contactSection}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/40 bg-[#0A0D12]/65 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm hover:border-white/65 hover:bg-[#0A0D12]/80 transition-colors whitespace-nowrap"
              >
                <span>Request a Callback</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Dark Footer */}
      <footer className="border-t border-white/[0.08] bg-[#0A0D12]">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-5">
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[-0.02em] text-white"
              >
                <BrandMark className="h-6 w-6 shrink-0" />
                <span>KCG Consulting · Automation Add-Ons</span>
              </a>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#A1A1AA]">
                Optional 24/7 AI Receptionist and Lead Pipeline &amp; Two-Way Inbox upgrades built for local service businesses.
              </p>
              <p className="mt-3 font-mono text-[11px] text-[#A1A1AA]">
                {CONTACT_LINKS.location}
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium text-white">Navigation</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#A1A1AA]">
                <li>
                  <a href="#why-speed" className="hover:text-white transition-colors">
                    Why Speed
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#compare" className="hover:text-white transition-colors">
                    Compare
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-medium text-white">Contact</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#A1A1AA]">
                <li>
                  <a
                    href={CONTACT_LINKS.mainSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    kcgconsultingor.com
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_LINKS.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_LINKS.email}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_LINKS.phoneHref}
                    aria-label={`Call KCG Consulting at ${CONTACT_LINKS.phoneDisplay}`}
                    className="inline-flex min-h-[28px] items-center underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white transition-colors tabular-nums"
                  >
                    {CONTACT_LINKS.phoneDisplay}
                  </a>
                </li>
                <li>{CONTACT_LINKS.location}</li>
              </ul>
            </div>

            {/* Legal */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium text-white">Legal</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#A1A1AA]">
                <li>
                  <button
                    type="button"
                    onClick={(e) => onOpenLegal('privacy', e.currentTarget)}
                    className="text-left hover:text-white transition-colors"
                  >
                    Privacy &amp; OCPA
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => onOpenLegal('sms', e.currentTarget)}
                    className="text-left hover:text-white transition-colors"
                  >
                    SMS Compliance
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => onOpenLegal('terms', e.currentTarget)}
                    className="text-left hover:text-white transition-colors"
                  >
                    Terms of Use
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} KCG Consulting. Central Point, Oregon.</p>
            <p>Zero tracking cookies · Oregon HB 3865 &amp; OCPA aligned</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
