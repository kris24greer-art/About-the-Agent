import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ExternalLink,
  Flame,
  Gift,
  Snowflake,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  PATH1_PRICING_TIERS,
  PATH2_PRICING_TIERS,
} from '../data/showcaseContent';
import { toggleFaqSelection, type GuidePathId } from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';

interface PricingAndFaqSectionProps {
  activePath: GuidePathId;
  onSelectPath: (path: GuidePathId) => void;
}

export const PricingAndFaqSection: React.FC<PricingAndFaqSectionProps> = ({
  activePath,
  onSelectPath,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const isPath1 = activePath === 'path1';

  return (
    <>
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="border-t border-white/[0.08] bg-[#0A0D12] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow accent={isPath1 ? 'copper' : 'alpine'}>
                Transparent Pricing · Zero Lock-In Surprises
              </Eyebrow>
              <h2
                id="pricing-heading"
                className="heading-tight mt-3 text-3xl font-bold text-white sm:text-4xl"
              >
                Two clear investment paths, aligned 1-to-1 with KCG Consulting.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
                Compare Path 1 team training &amp; monthly advisory against Path 2 done-for-you
                websites &amp; automation. Every scope is confirmed in plain English before billing.
              </p>
            </div>

            {/* Dual-Path Pricing Tabs */}
            <div
              role="tablist"
              aria-label="Choose pricing path"
              className="inline-flex shrink-0 flex-wrap gap-1 rounded-xl border border-white/[0.14] bg-[#12161E] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isPath1}
                onClick={() => onSelectPath('path1')}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                  isPath1
                    ? 'bg-[#B35224] text-white'
                    : 'text-[#D4D4D8] hover:text-white'
                }`}
              >
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Path 1: AI Team Training</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={!isPath1}
                onClick={() => onSelectPath('path2')}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                  !isPath1
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#D4D4D8] hover:text-white'
                }`}
              >
                <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Path 2: Websites &amp; Automation</span>
              </button>
            </div>
          </div>

          {/* Path 1 Pricing Grid */}
          {isPath1 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {PATH1_PRICING_TIERS.map((tier) => (
                <article
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                    tier.recommended
                      ? 'path-copper-glow border-[#E07A48] bg-[#151A24]'
                      : 'border-white/[0.14] bg-[#12161E]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#E07A48]">
                        {tier.teamRange}
                      </span>
                      {tier.recommended && (
                        <span className="rounded-md bg-[#B35224] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          Most Common
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-white">{tier.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{tier.summary}</p>

                    <div className="mt-5 rounded-xl border border-white/[0.1] bg-[#0D1118] p-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs text-[#A1A1AA]">1-Week Launch Sprint</span>
                        <span className="tabular-nums text-2xl font-extrabold text-white">
                          {tier.sprintPrice}
                        </span>
                      </div>
                      <div className="mt-2 flex items-baseline justify-between gap-2 border-t border-white/[0.08] pt-2">
                        <span className="text-xs text-[#A1A1AA]">Monthly AI Advisory</span>
                        <span className="tabular-nums text-base font-bold text-[#E07A48]">
                          {tier.monthlyPrice}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-[#D4D4D8]">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#E07A48]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact-check"
                    className={`mt-7 inline-flex min-h-[44px] items-center justify-center rounded-xl px-5 py-2.5 text-xs font-semibold transition-colors ${
                      tier.recommended
                        ? 'bg-[#B35224] text-white hover:bg-[#9E461D]'
                        : 'border border-white/25 bg-white/[0.06] text-white hover:border-white/50 hover:bg-white/[0.12]'
                    }`}
                  >
                    {tier.ctaLabel}
                  </a>
                </article>
              ))}
            </div>
          ) : (
            /* Path 2 Pricing Grid — 4 Tiers Aligned 1-to-1 with kcgconsultingor.com */
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {PATH2_PRICING_TIERS.map((tier) => {
                const isHighlight = tier.id === 'tier-2-growth';
                return (
                  <article
                    key={tier.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 ${
                      isHighlight
                        ? 'path-alpine-glow border-[#38BDF8] bg-[#151A24]'
                        : 'border-white/[0.14] bg-[#12161E]'
                    }`}
                  >
                    <div>
                      <div className="flex min-h-[24px] items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#38BDF8]">
                          Path 2 · Done-For-You
                        </span>
                        {tier.badge && (
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                              isHighlight
                                ? 'bg-[#2563EB] text-white'
                                : 'border border-[#38BDF8]/40 bg-[#0D1A2B] text-[#38BDF8]'
                            }`}
                          >
                            {tier.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-lg font-bold leading-snug text-white">
                        {tier.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{tier.summary}</p>

                      <div className="mt-4 rounded-xl border border-white/[0.1] bg-[#0D1118] p-3.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[11px] text-[#A1A1AA]">Founding / Setup</span>
                          <span className="tabular-nums text-xl font-extrabold text-white">
                            {tier.foundingPrice}
                          </span>
                        </div>
                        <p className="mt-0.5 text-right text-[11px] text-[#A1A1AA]">
                          {tier.standardPrice}
                        </p>
                        <div className="mt-2 flex items-baseline justify-between gap-2 border-t border-white/[0.08] pt-2">
                          <span className="text-[11px] text-[#A1A1AA]">Monthly</span>
                          <span className="tabular-nums text-sm font-bold text-[#38BDF8]">
                            {tier.monthlyPrice}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#D4D4D8]">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {tier.external ? (
                      <a
                        href={tier.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/[0.12]"
                      >
                        <span>{tier.ctaLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href={tier.ctaHref}
                        className={`mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                          isHighlight
                            ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                            : 'border border-white/25 bg-white/[0.06] text-white hover:border-white/50 hover:bg-white/[0.12]'
                        }`}
                      >
                        {tier.ctaLabel}
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* Always-Visible Client Bundle Perk Callout Bar */}
          <div className="mt-8 rounded-2xl border border-[#E07A48]/45 bg-gradient-to-r from-[#181415] via-[#12161E] to-[#101826] p-5 sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E07A48]/40 bg-[#1B1310] text-[#E07A48]">
                  <Gift className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#E07A48]">
                    Client Bundle Perk
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white">
                    Already have a website you love? Start on Path 1—no rebuild needed. Active KCG
                    Tier 2 or Tier 3 Website client? Get{' '}
                    <strong className="text-[#E07A48]">$250 off</strong> your 1-Week AI Launch
                    Sprint and add Small Team Monthly AI Advisory for{' '}
                    <strong className="text-[#38BDF8]">$149/mo</strong> (instead of $199/mo).
                  </p>
                </div>
              </div>

              <a
                href="#contact-check"
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0D12] transition-colors hover:bg-white/90"
              >
                Ask About Bundle Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Plain-English FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-white/[0.08] bg-[#0A0D12] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Plain-English FAQ</Eyebrow>
          <h2
            id="faq-heading"
            className="heading-tight mt-3 text-3xl font-bold text-white sm:text-4xl"
          >
            Straight answers before you spend a dollar.
          </h2>

          <div className="mt-8 divide-y divide-white/[0.1] rounded-2xl border border-white/[0.14] bg-[#12161E]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="px-5 sm:px-6">
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId((prev) => toggleFaqSelection(prev, item.id))}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-white transition-colors hover:text-[#E07A48] sm:text-base"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-5 text-sm leading-relaxed text-[#D4D4D8]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
