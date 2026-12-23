import React, { useState } from 'react';
import { Check, Plus, ShieldCheck } from 'lucide-react';
import {
  ADDON_PRICING_CARDS,
  FAQ_ITEMS,
  TRAINING_PRICING_TIERS,
} from '../data/showcaseContent';
import {
  toggleFaqSelection,
  type PricingGroupTab,
} from '../utils/showcaseLogic';
import { Eyebrow } from './BrandMark';
import type { LegalTabId } from './LegalModal';

interface PricingAndFaqSectionProps {
  activeGroup: PricingGroupTab;
  onChangeGroup: (group: PricingGroupTab) => void;
  onOpenLegal?: (tab: LegalTabId, triggerEl: HTMLButtonElement | null) => void;
}

export const PricingAndFaqSection: React.FC<PricingAndFaqSectionProps> = ({
  activeGroup,
  onChangeGroup,
  onOpenLegal,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  return (
    <>
      {/* SECTION 7: Transparent Training & Add-On Pricing */}
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow label="Transparent Pricing" align="center" />
          <h2
            id="pricing-heading"
            className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
          >
            Team training or done-for-you systems. Pick what fits now.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
            No mystery retainers or surprise per-chat charges. Start with self-paced Level 1 training or plug in specific automation add-ons.
          </p>

          {/* Toggleable Pricing Group Tabs */}
          <div className="mt-8 flex justify-center">
            <div
              role="tablist"
              aria-label="Pricing categories"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-[#12161E] p-1.5"
            >
              <button
                id="pricing-tab-training"
                type="button"
                role="tab"
                aria-selected={activeGroup === 'training'}
                aria-controls="pricing-panel-training"
                onClick={() => onChangeGroup('training')}
                className={`min-h-[42px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm whitespace-nowrap ${
                  activeGroup === 'training'
                    ? 'border-white bg-white text-[#0A0D12]'
                    : 'border-transparent text-[#D4D4D8] hover:border-white/30 hover:text-white'
                }`}
              >
                Team AI Training &amp; Monthly Advisory
              </button>
              <button
                id="pricing-tab-addons"
                type="button"
                role="tab"
                aria-selected={activeGroup === 'addons'}
                aria-controls="pricing-panel-addons"
                onClick={() => onChangeGroup('addons')}
                className={`min-h-[42px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm whitespace-nowrap ${
                  activeGroup === 'addons'
                    ? 'border-white bg-white text-[#0A0D12]'
                    : 'border-transparent text-[#D4D4D8] hover:border-white/30 hover:text-white'
                }`}
              >
                Done-For-You Automation Add-Ons
              </button>
            </div>
          </div>
        </div>

        {/* GROUP A: Team AI Training & Monthly Advisory */}
        {activeGroup === 'training' && (
          <div
            id="pricing-panel-training"
            role="tabpanel"
            aria-labelledby="pricing-tab-training"
            className="mt-10"
          >
            <div className="mx-auto mb-7 flex max-w-4xl items-start gap-3 rounded-xl border border-[#C25E2C]/70 bg-[#12161E] px-5 py-4 text-left">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[#C25E2C]"
                aria-hidden="true"
              />
              <div className="text-xs leading-relaxed text-[#E4E4E7] sm:text-sm">
                <span className="font-medium text-white">Your Monthly AI Department:</span>{' '}
                Requires a paid business AI plan ($20–$200/mo paid directly to your AI provider—such as Google Workspace Gemini, ChatGPT Business, Claude Team, or Microsoft Copilot—so company data stays private).
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {TRAINING_PRICING_TIERS.map((tier) => (
                <article
                  key={tier.id}
                  data-testid={`training-card-${tier.id}`}
                  className={`flex flex-col justify-between rounded-2xl border bg-[#12161E] p-7 ${
                    tier.recommended
                      ? 'border-[#C25E2C]'
                      : 'border-white/[0.18]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-[#A1A1AA]">{tier.teamRange}</span>
                      {tier.recommended && (
                        <span className="font-medium uppercase tracking-[0.1em] text-[#E07A48]">
                          Recommended for Teams
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-xl font-medium tracking-[-0.02em] text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {tier.summary}
                    </p>

                    <div className="mt-6 border-y border-white/[0.1] py-5">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <span className="heading-tight whitespace-nowrap tabular-nums text-[1.95rem] font-medium leading-none text-white xl:text-[2.15rem]">
                          {tier.sprintPrice}
                        </span>
                        <span className="text-xs text-[#A1A1AA] whitespace-nowrap">
                          1-Week Launch Sprint
                        </span>
                      </div>
                      <p className="mt-2.5 font-mono text-xs tabular-nums text-[#E07A48]">
                        + {tier.monthlyPrice} Monthly AI Advisory
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#D4D4D8]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#E07A48]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <a
                      href="#contact-check"
                      className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                        tier.recommended
                          ? 'bg-[#B35224] text-white hover:bg-[#C25E2C]'
                          : 'bg-white text-[#0A0D12] hover:bg-white/90'
                      }`}
                    >
                      {tier.ctaLabel}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* GROUP B: Done-For-You Automation Add-Ons & Full Systems */}
        {activeGroup === 'addons' && (
          <div
            id="pricing-panel-addons"
            role="tabpanel"
            aria-labelledby="pricing-tab-addons"
            className="mt-10"
          >
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
              {ADDON_PRICING_CARDS.map((plan) => (
                <article
                  key={plan.id}
                  data-testid={`pricing-card-${plan.id}`}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.18] bg-[#12161E] p-7 sm:p-8"
                >
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E07A48]">
                      {plan.levelTag}
                    </p>
                    <h3 className="mt-2 text-xl font-medium tracking-[-0.02em] text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {plan.tagline}
                    </p>

                    <div className="mt-6 border-y border-white/[0.1] py-5">
                      <div className="flex items-baseline gap-2">
                        <span className="heading-tight tabular-nums text-[2.4rem] font-medium leading-none text-white">
                          {plan.monthly}
                        </span>
                        <span className="text-sm text-[#A1A1AA]">/mo flat</span>
                      </div>
                      <p className="mt-2.5 font-mono text-xs tabular-nums text-[#E4E4E7]">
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
                      href="#contact-check"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
                    >
                      {plan.ctaLabel}
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Dedicated Tier 3 — Full Local Authority (Custom) Strip */}
            <article
              data-testid="tier-3-authority-strip"
              className="mx-auto mt-6 max-w-4xl rounded-2xl border border-white/[0.2] bg-[#12161E] p-7 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
                <div className="max-w-xl">
                  <Eyebrow label="Level 4 · Full-Stack Connected Systems" />
                  <h3 className="heading-tight mt-3 text-[1.45rem] font-medium leading-[1.2] text-white sm:text-[1.65rem]">
                    Tier 3 — Full Local Authority (Custom)
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                    Full connected AI stack (24/7 AI Receptionist + Operations Autopilot included), multi-location local SEO, internal SOP bots, custom KPI dashboards, and priority local support.
                  </p>
                  <p className="mt-4 font-mono text-xs tabular-nums text-white">
                    From $3,995 standard ($2,995 Founding Local Partner) · From $895/mo
                  </p>
                </div>
                <div className="shrink-0">
                  <a
                    href="#contact-check"
                    aria-label="Request a scoping call for Tier 3 — Full Local Authority"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-white/40 bg-white/[0.07] px-6 py-2.5 text-sm font-semibold text-white hover:border-white/65 hover:bg-white/[0.14] transition-colors whitespace-nowrap lg:w-auto"
                  >
                    Request a Scoping Call
                  </a>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* Concise terms/disclaimer footnote */}
        <p
          data-testid="pricing-terms-footnote"
          className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-[#A1A1AA]"
        >
          Interactive prompts, fictional scenarios, and weekly time estimates on this guide are illustrative samples only. Final scope, software choices, and scheduling are confirmed in writing before billing.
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

      {/* SECTION 8: Plain-English FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow label="Plain-English FAQ" align="center" />
          <h2
            id="faq-heading"
            className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
          >
            Straight answers to the questions local owners ask most.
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
                  className="flex min-h-[64px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-white sm:px-6 sm:text-[15px]"
                >
                  <span>{item.question}</span>
                  <Plus
                    className={`h-4 w-4 shrink-0 text-[#D4D4D8] transition-transform duration-200 ${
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
                    <p className="border-t border-white/[0.1] px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[#D4D4D8] sm:px-6">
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
