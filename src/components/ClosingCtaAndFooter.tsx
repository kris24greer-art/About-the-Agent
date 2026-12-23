import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS, CONTACT_LINKS } from '../data/showcaseContent';
import {
  isContactCheckValid,
  validateContactCheckForm,
  type ContactCheckFormErrors,
  type ContactCheckFormValues,
} from '../utils/showcaseLogic';
import { BrandMark, Eyebrow } from './BrandMark';
import type { LegalTabId } from './LegalModal';

interface ClosingCtaAndFooterProps {
  onOpenLegal: (tab: LegalTabId, triggerEl: HTMLButtonElement | null) => void;
}

export const ClosingCtaAndFooter: React.FC<ClosingCtaAndFooterProps> = ({ onOpenLegal }) => {
  const [values, setValues] = useState<ContactCheckFormValues>({
    name: '',
    businessAndTeam: '',
    biggestTimeWaster: '',
  });
  const [errors, setErrors] = useState<ContactCheckFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactCheckForm(values);
    setErrors(validationErrors);
    if (!isContactCheckValid(validationErrors)) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact-check"
        aria-labelledby="contact-check-heading"
        className="dusk-fallback-card relative overflow-hidden border-t border-white/[0.1] py-20 sm:py-24"
      >
        <img
          src={ASSETS.ctaDusk}
          alt=""
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0D12]/80 via-[#0A0D12]/85 to-[#0A0D12]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Copy & Direct Contact */}
            <div className="lg:col-span-6">
              <Eyebrow>Free 15-Min Practical AI Check</Eyebrow>
              <h2
                id="contact-check-heading"
                className="heading-tight mt-3 text-3xl font-bold text-white sm:text-4xl"
              >
                Tell us what eats up your week—we will tell you honestly which path fits.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#D4D4D8]">
                No high-pressure slide deck. If a $20/mo tool is all you need, Kris will tell you on
                the spot and save you thousands.
              </p>

              <div className="mt-8 space-y-3 rounded-2xl border border-white/[0.14] bg-[#12161E]/90 p-5 backdrop-blur-sm">
                <p className="text-sm font-bold text-white">
                  {CONTACT_LINKS.ownerName} · {CONTACT_LINKS.companyName}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm text-[#D4D4D8]">
                  <a
                    href={CONTACT_LINKS.phoneHref}
                    aria-label={`Call ${CONTACT_LINKS.companyName} at ${CONTACT_LINKS.phoneDisplay}`}
                    className="inline-flex items-center gap-2 font-semibold text-white underline decoration-white/30 underline-offset-4 hover:text-[#E07A48]"
                  >
                    <Phone className="h-4 w-4 text-[#E07A48]" aria-hidden="true" />
                    <span>{CONTACT_LINKS.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${CONTACT_LINKS.email}`}
                    className="inline-flex items-center gap-2 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>{CONTACT_LINKS.email}</span>
                  </a>
                </div>
                <p className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 text-[#E07A48]" aria-hidden="true" />
                  <span>Serving Central Point, Medford, Ashland &amp; Southern Oregon</span>
                </p>
              </div>
            </div>

            {/* Right Validated 3-Field Inquiry Card */}
            <div className="rounded-2xl border border-white/[0.16] bg-[#12161E]/95 p-6 shadow-2xl backdrop-blur-sm sm:p-7 lg:col-span-6">
              {submitted ? (
                <div className="space-y-4 py-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#34D399]/15 text-[#34D399]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Ready to send your 15-min check note, {values.name.trim()}.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D4D4D8]">
                    Your note is pre-formatted below so nothing is tracked or stored in this
                    browser. Email Kris directly or tap to call right now.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`mailto:${CONTACT_LINKS.email}?subject=${encodeURIComponent(
                        `15-Min Practical AI Check — ${values.businessAndTeam.trim()}`,
                      )}&body=${encodeURIComponent(
                        `Name: ${values.name.trim()}\nBusiness & Team Size: ${values.businessAndTeam.trim()}\nBiggest Weekly Time-Waster: ${values.biggestTimeWaster.trim()}`,
                      )}`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0D12] hover:bg-white/90"
                    >
                      Open Pre-Filled Email to Kris
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setValues({ name: '', businessAndTeam: '', biggestTimeWaster: '' });
                        setErrors({});
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/25 px-4 py-2.5 text-xs font-semibold text-white hover:border-white/50"
                    >
                      Edit Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="check-name"
                      className="block text-xs font-semibold text-[#E4E4E7]"
                    >
                      Your Name
                    </label>
                    <input
                      id="check-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Jordan Vance"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.16] bg-[#0A0D12] px-3.5 py-2.5 text-sm text-white placeholder-[#71717A] focus:border-[#E07A48] focus:outline-none"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="check-business"
                      className="block text-xs font-semibold text-[#E4E4E7]"
                    >
                      Business Name &amp; Team Size
                    </label>
                    <input
                      id="check-business"
                      type="text"
                      value={values.businessAndTeam}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, businessAndTeam: e.target.value }))
                      }
                      placeholder="e.g., Rogue Valley Plumbing · 6 people"
                      aria-invalid={Boolean(errors.businessAndTeam)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.16] bg-[#0A0D12] px-3.5 py-2.5 text-sm text-white placeholder-[#71717A] focus:border-[#E07A48] focus:outline-none"
                    />
                    {errors.businessAndTeam && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                        {errors.businessAndTeam}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="check-time-waster"
                      className="block text-xs font-semibold text-[#E4E4E7]"
                    >
                      What eats up the most time each week?
                    </label>
                    <textarea
                      id="check-time-waster"
                      rows={3}
                      value={values.biggestTimeWaster}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, biggestTimeWaster: e.target.value }))
                      }
                      placeholder="e.g., Typing estimates after 7 PM, missed calls while on job sites, or open quotes slipping through..."
                      aria-invalid={Boolean(errors.biggestTimeWaster)}
                      className="mt-1.5 w-full rounded-xl border border-white/[0.16] bg-[#0A0D12] px-3.5 py-2.5 text-sm text-white placeholder-[#71717A] focus:border-[#E07A48] focus:outline-none"
                    />
                    {errors.biggestTimeWaster && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                        {errors.biggestTimeWaster}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0A0D12] transition-colors hover:bg-white/90"
                  >
                    Prepare My 15-Min Check Note
                  </button>

                  <p className="text-center text-[11px] text-[#A1A1AA]">
                    Zero tracking cookies · Zero spam · Local Southern Oregon advisor
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.1] bg-[#080B0F] pb-24 pt-10 sm:pb-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <BrandMark className="h-7 w-7" />
            <div>
              <p className="text-sm font-semibold text-white">{CONTACT_LINKS.guideName}</p>
              <p className="text-xs text-[#A1A1AA]">
                {CONTACT_LINKS.companyName} · {CONTACT_LINKS.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#D4D4D8]">
            <a
              href={CONTACT_LINKS.mainSite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <span>kcgconsultingor.com</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            {(
              [
                ['privacy', 'Privacy Policy'],
                ['terms', 'Terms'],
                ['accessibility', 'Accessibility'],
                ['sms', 'SMS/Data Notice'],
              ] as const
            ).map(([tabId, label]) => (
              <button
                key={tabId}
                type="button"
                onClick={(e) => onOpenLegal(tabId, e.currentTarget)}
                className="min-h-[32px] underline-offset-4 hover:text-white hover:underline"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
};
