import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import {
  CONTACT_LINKS,
  FAQ_ITEMS,
  PRICING_CARDS,
} from '../data/showcaseContent';
import { BASE_KCG_TIERS, toggleFaqSelection } from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';
import type { LegalTabId } from './LegalModal';

interface PricingAndFaqSectionProps {
  onOpenLegal?: (tab: LegalTabId, triggerEl: HTMLButtonElement | null) => void;
}

export const PricingAndFaqSection: React.FC<PricingAndFaqSectionProps> = ({
  onOpenLegal,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  return (
    <>
      {/* SECTION 8: Locked Add-On Pricing Cards */}
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow label="Pricing" align="center" />
          <h2
            id="pricing-heading"
            className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
          >
            Straightforward flat pricing.{' '}
            <br />
            Add only what you need.
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {PRICING_CARDS.map((plan) => (
            <article
              key={plan.id}
              data-testid={`pricing-card-${plan.id}`}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.18] bg-[#12161E] p-7 sm:p-8"
            >
              <div>
                <h3 className="text-xl font-medium tracking-[-0.02em] text-white">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {plan.tagline}
                </p>

                <div className="mt-7 border-y border-white/[0.08] py-6">
                  <div className="flex items-baseline gap-2">
                    <span className="heading-tight tabular-nums text-[2.5rem] font-medium leading-none text-white">
                      {plan.monthly}
                    </span>
                    <span className="text-sm text-[#A1A1AA]">/mo flat</span>
                  </div>
                  <p className="mt-2.5 font-mono text-xs tabular-nums text-[#D4D4D8]">
                    + {plan.setup} one-time setup
                  </p>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#D4D4D8]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <a
                  href={CONTACT_LINKS.contactSection}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
                >
                  {plan.ctaLabel}
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Tier 3 — Full Local Authority Strip */}
        <article
          data-testid="tier-3-authority-strip"
          className="mx-auto mt-6 max-w-4xl rounded-2xl border border-white/[0.2] bg-[#12161E] p-7 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-xl">
              <Eyebrow label="HIGH-VOLUME & MULTI-LOCATION" />
              <h3 className="heading-tight mt-3 text-[1.45rem] font-medium leading-[1.2] text-white sm:text-[1.65rem]">
                Tier 3 — Full Local Authority
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                Custom multi-location or high-volume website, full automation stack (24/7 AI Receptionist + Lead Pipeline &amp; Two-Way Inbox included), local SEO campaigns, priority support, and Monthly Performance Recap.
              </p>
              <p className="mt-4 font-mono text-xs tabular-nums text-white">
                From $2,995 Founding Setup (standard from $3,995) · From $895/mo
              </p>
            </div>
            <div className="shrink-0">
              <a
                href={CONTACT_LINKS.contactSection}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Request a scoping call for Tier 3 — Full Local Authority"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-white/40 bg-white/[0.07] px-6 py-2.5 text-sm font-semibold text-white hover:border-white/65 hover:bg-white/[0.14] transition-colors whitespace-nowrap lg:w-auto"
              >
                Request a Scoping Call
              </a>
            </div>
          </div>
        </article>

        {/* Tier pairing caption + quiet commitment & terms footnote */}
        <div className="mx-auto mt-6 max-w-4xl rounded-xl border border-white/[0.14] bg-[#0D1016] px-6 py-4 text-center">
          <p className="text-xs leading-relaxed text-[#A1A1AA] sm:text-[13px]">
            Both add-ons are completely optional upgrades that pair cleanly with any KCG Consulting base plan:{' '}
            {BASE_KCG_TIERS.map((tier, idx) => (
              <React.Fragment key={tier.name}>
                <span className="text-white font-medium">{tier.name}</span>{' '}
                <span className="tabular-nums text-[#D4D4D8]">
                  ({tier.founding} / {tier.monthly})
                </span>
                {idx < BASE_KCG_TIERS.length - 1
                  ? idx === BASE_KCG_TIERS.length - 2
                    ? ', or '
                    : ', '
                  : '.'}
              </React.Fragment>
            ))}
          </p>
        </div>

        <p
          data-testid="pricing-terms-footnote"
          className="mx-auto mt-4 max-w-3xl text-center text-xs leading-relaxed text-[#A1A1AA]"
        >
          6-month initial commitment (month-to-month after with 30-day notice). Interactive AI prompts, responses, and workflow previews are illustrative samples only; final estimates, project scope, and scheduling are confirmed in your written agreement.
          {onOpenLegal && (
            <>
              {' '}
              <button
                type="button"
                onClick={(e) => onOpenLegal('terms', e.currentTarget)}
                className="text-[#E4E4E7] underline underline-offset-4 hover:text-white transition-colors"
              >
                View Terms
              </button>
              .
            </>
          )}
        </p>
      </section>

      {/* SECTION 9: 2-Column FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow label="FAQ" align="center" />
          <h2
            id="faq-heading"
            className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
          >
            You have questions.{' '}
            <br />
            We have answers.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-white/[0.18] bg-[#12161E] transition-colors hover:border-white/40"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenFaqId((prev) => toggleFaqSelection(prev, item.id))
                  }
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-white sm:px-6 sm:text-[15px]"
                >
                  <span>{item.question}</span>
                  <Plus
                    className={`h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-200 ${
                      isOpen ? 'rotate-45 text-white' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-white/[0.07] px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[#A1A1AA] sm:px-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};
