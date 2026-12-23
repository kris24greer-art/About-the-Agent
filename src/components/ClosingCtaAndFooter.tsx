import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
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

const INITIAL_FORM: ContactCheckFormValues = {
  name: '',
  businessAndTeam: '',
  biggestTimeWaster: '',
};

export const ClosingCtaAndFooter: React.FC<ClosingCtaAndFooterProps> = ({
  onOpenLegal,
}) => {
  const [ctaImgFailed, setCtaImgFailed] = useState(false);
  const [formValues, setFormValues] = useState<ContactCheckFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactCheckFormErrors>({});
  const [submitted, setSubmitted] = useState<ContactCheckFormValues | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactCheckForm(formValues);
    setErrors(validationErrors);
    if (!isContactCheckValid(validationErrors)) {
      return;
    }
    setSubmitted({
      name: formValues.name.trim(),
      businessAndTeam: formValues.businessAndTeam.trim(),
      biggestTimeWaster: formValues.biggestTimeWaster.trim(),
    });
  };

  const mailtoSummaryHref = submitted
    ? `mailto:${CONTACT_LINKS.email}?subject=${encodeURIComponent(
        `15-Min Practical AI Check — ${submitted.businessAndTeam}`,
      )}&body=${encodeURIComponent(
        `Hi Kris,\n\nName: ${submitted.name}\nBusiness & Team Size: ${submitted.businessAndTeam}\nBiggest Time-Waster: ${submitted.biggestTimeWaster}\n\nLooking forward to a quick 15-minute check.`,
      )}`
    : `mailto:${CONTACT_LINKS.email}`;

  return (
    <div className="mt-8">
      {/* SECTION 9: Soft No-Pressure Closing Check + 3-Field Form */}
      <section
        id="contact-check"
        aria-labelledby="closing-cta-heading"
        className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24"
      >
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.16] dusk-fallback-hero px-6 py-12 sm:px-10 sm:py-14 lg:p-12">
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
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(10,13,18,0.95) 0%, rgba(10,13,18,0.88) 55%, rgba(10,13,18,0.82) 100%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Copy & Direct Local Contact */}
            <div className="lg:col-span-6">
              <Eyebrow label="Free 15-Min Check · No Sales Pitch" />
              <h2
                id="closing-cta-heading"
                className="heading-tight mt-4 text-[clamp(1.75rem,3.2vw,2.5rem)] font-medium leading-[1.12] text-white"
              >
                Not sure what&apos;s worth paying for? Take 15 minutes with a local human.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#D4D4D8] sm:text-[15px]">
                Tell us what eats up your week. We&apos;ll give you a straight answer on whether a $20/mo business AI plan is enough right now—or if an add-on will actually pay for itself.
              </p>

              {/* Direct local contact block */}
              <div className="mt-7 space-y-2.5 border-t border-white/[0.12] pt-6 text-sm text-[#E4E4E7]">
                <p className="font-medium text-white">
                  {CONTACT_LINKS.ownerName} · {CONTACT_LINKS.companyName}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#D4D4D8]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#C25E2C]" aria-hidden="true" />
                    <span>{CONTACT_LINKS.location}</span>
                  </span>
                  <a
                    href={CONTACT_LINKS.phoneHref}
                    aria-label={`Call ${CONTACT_LINKS.ownerName} at ${CONTACT_LINKS.phoneDisplay}`}
                    className="inline-flex min-h-[32px] items-center gap-1.5 font-mono tabular-nums text-white underline decoration-white/35 underline-offset-4 hover:decoration-white transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C25E2C]" aria-hidden="true" />
                    <span>{CONTACT_LINKS.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${CONTACT_LINKS.email}`}
                    className="inline-flex min-h-[32px] items-center gap-1.5 text-white underline decoration-white/35 underline-offset-4 hover:decoration-white transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#C25E2C]" aria-hidden="true" />
                    <span>{CONTACT_LINKS.email}</span>
                  </a>
                </div>
                <div className="pt-2">
                  <a
                    href={CONTACT_LINKS.mainSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center text-xs font-medium text-[#D4D4D8] underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
                  >
                    ← Visit main KCG Consulting site (kcgconsultingor.com)
                  </a>
                </div>
              </div>
            </div>

            {/* Right Compact 3-Field Plain-English Form */}
            <div className="rounded-xl border border-white/20 bg-[#0A0D12]/90 p-6 backdrop-blur-md lg:col-span-6">
              {submitted ? (
                <div
                  data-testid="contact-check-confirmation"
                  aria-live="polite"
                  className="space-y-4 py-2"
                >
                  <div className="flex items-center gap-2.5 text-[#E07A48]">
                    <CheckCircle2 className="h-5 w-5 text-[#C25E2C]" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.12em]">
                      Ready for Your 15-Min Check
                    </span>
                  </div>
                  <h3 className="text-lg font-medium text-white">
                    Thanks, {submitted.name}. Your notes are saved right here.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D4D4D8]">
                    Send this summary straight to Kris by email or call{' '}
                    <a
                      href={CONTACT_LINKS.phoneHref}
                      aria-label={`Call KCG Consulting at ${CONTACT_LINKS.phoneDisplay}`}
                      className="font-mono tabular-nums text-white underline underline-offset-4"
                    >
                      {CONTACT_LINKS.phoneDisplay}
                    </a>{' '}
                    and we&apos;ll walk through it together.
                  </p>
                  <div className="rounded-lg border border-white/[0.12] bg-[#12161E] p-4 text-xs leading-relaxed text-[#D4D4D8]">
                    <p>
                      <strong className="text-white">Business &amp; Team:</strong>{' '}
                      {submitted.businessAndTeam}
                    </p>
                    <p className="mt-1.5">
                      <strong className="text-white">Biggest Time-Waster:</strong>{' '}
                      {submitted.biggestTimeWaster}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={mailtoSummaryHref}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#B35224] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C25E2C] transition-colors whitespace-nowrap"
                    >
                      Email Summary to Kris
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setFormValues(INITIAL_FORM);
                        setErrors({});
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/35 px-4 py-2.5 text-xs font-medium text-white hover:border-white/60 transition-colors"
                    >
                      Edit Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#E4E4E7]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formValues.name}
                      onChange={(e) => {
                        setFormValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g., Jordan Patel"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/25 bg-[#12161E] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A1A1AA] focus:border-white focus:outline-none"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#E07A48]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-medium text-[#E4E4E7]"
                    >
                      Business &amp; Team Size
                    </label>
                    <input
                      id="contact-business"
                      name="businessAndTeam"
                      type="text"
                      autoComplete="organization"
                      required
                      value={formValues.businessAndTeam}
                      onChange={(e) => {
                        setFormValues((prev) => ({
                          ...prev,
                          businessAndTeam: e.target.value,
                        }));
                        if (errors.businessAndTeam) {
                          setErrors((prev) => ({ ...prev, businessAndTeam: undefined }));
                        }
                      }}
                      placeholder="e.g., Creekside Plumbing · 4 people"
                      aria-invalid={Boolean(errors.businessAndTeam)}
                      aria-describedby={
                        errors.businessAndTeam ? 'contact-business-error' : undefined
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/25 bg-[#12161E] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A1A1AA] focus:border-white focus:outline-none"
                    />
                    {errors.businessAndTeam && (
                      <p
                        id="contact-business-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#E07A48]"
                      >
                        {errors.businessAndTeam}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timewaster"
                      className="block text-xs font-medium text-[#E4E4E7]"
                    >
                      Biggest Time-Waster Right Now
                    </label>
                    <textarea
                      id="contact-timewaster"
                      name="biggestTimeWaster"
                      rows={3}
                      required
                      value={formValues.biggestTimeWaster}
                      onChange={(e) => {
                        setFormValues((prev) => ({
                          ...prev,
                          biggestTimeWaster: e.target.value,
                        }));
                        if (errors.biggestTimeWaster) {
                          setErrors((prev) => ({ ...prev, biggestTimeWaster: undefined }));
                        }
                      }}
                      placeholder="e.g., Typing estimates at 8 PM and missing calls while out on jobs."
                      aria-invalid={Boolean(errors.biggestTimeWaster)}
                      aria-describedby={
                        errors.biggestTimeWaster ? 'contact-timewaster-error' : undefined
                      }
                      className="mt-1.5 w-full rounded-lg border border-white/25 bg-[#12161E] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A1A1AA] focus:border-white focus:outline-none"
                    />
                    {errors.biggestTimeWaster && (
                      <p
                        id="contact-timewaster-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#E07A48]"
                      >
                        {errors.biggestTimeWaster}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#B35224] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C25E2C] transition-colors"
                  >
                    Prepare My 15-Min Check
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Dark Footer */}
      <footer className="border-t border-white/[0.1] bg-[#0A0D12]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-5">
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[-0.02em] text-white"
              >
                <BrandMark className="h-6 w-6 shrink-0" />
                <span>KCG Consulting · Practical AI Field Guide</span>
              </a>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#A1A1AA]">
                Plain-English AI training, 24/7 AI Receptionist, and Operations Autopilot systems built for Southern Oregon small businesses.
              </p>
              <p className="mt-3 font-mono text-[11px] text-[#A1A1AA]">
                {CONTACT_LINKS.ownerName} · {CONTACT_LINKS.location}
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium text-white">Guide Sections</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#A1A1AA]">
                <li>
                  <a href="#the-data" className="hover:text-white transition-colors">
                    The Data
                  </a>
                </li>
                <li>
                  <a href="#fit-check" className="hover:text-white transition-colors">
                    What Do I Need?
                  </a>
                </li>
                <li>
                  <a href="#ai-spectrum" className="hover:text-white transition-colors">
                    4 Levels of AI
                  </a>
                </li>
                <li>
                  <a href="#use-or-skip" className="hover:text-white transition-colors">
                    Use vs. Skip
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Training &amp; Add-Ons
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
              <h3 className="text-xs font-medium text-white">Local Contact</h3>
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
              <h3 className="text-xs font-medium text-white">Legal &amp; Notices</h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-[#A1A1AA]">
                <li>
                  <button
                    type="button"
                    onClick={(e) => onOpenLegal('privacy', e.currentTarget)}
                    className="text-left hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => onOpenLegal('terms', e.currentTarget)}
                    className="text-left hover:text-white transition-colors"
                  >
                    Terms
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => onOpenLegal('accessibility', e.currentTarget)}
                    className="text-left hover:text-white transition-colors"
                  >
                    Accessibility
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(e) => onOpenLegal('sms', e.currentTarget)}
                    className="text-left hover:text-white transition-colors"
                  >
                    SMS/Data Notice
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.1] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} KCG Consulting. Central Point, Oregon.</p>
            <p>Zero tracking cookies · Oregon HB 3865 &amp; OCPA aligned</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
