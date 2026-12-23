import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  Clock,
  DollarSign,
  LayoutGrid,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ASSETS,
  BENTO_FEATURES,
  COMPARISON_KCG,
  COMPARISON_MANUAL,
  type BentoFeature,
} from '../data/showcaseContent';
import { BrandMark, Eyebrow } from './BrandMark';

const renderFeatureIcon = (icon: BentoFeature['icon']) => {
  const cls = 'h-5 w-5 text-[#D4D4D8]';
  switch (icon) {
    case 'dollar':
      return <DollarSign className={cls} aria-hidden="true" />;
    case 'phone':
      return <Phone className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
  }
};

export const BentoAndCompareSection: React.FC = () => {
  const [bentoImgFailed, setBentoImgFailed] = useState(false);

  return (
    <>
      {/* SECTION 5: Bento Capabilities Grid */}
      <section
        id="features"
        aria-labelledby="features-heading"
        className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="max-w-xl">
          <Eyebrow label="Features" />
          <h2
            id="features-heading"
            className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
          >
            Practical automation.{' '}
            <br />
            Built for real local shops.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          {/* Left tall atmospheric dusk photo card */}
          <article className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-2xl border border-white/[0.16] p-7 dusk-fallback-card lg:col-span-4 lg:min-h-full">
            {!bentoImgFailed && (
              <img
                src={ASSETS.bentoDusk}
                alt="Atmospheric Southern Oregon twilight ridge behind dark evergreens"
                width={896}
                height={1200}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setBentoImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0D12] via-[#0A0D12]/55 to-[#0A0D12]/15"
            />
            <div className="relative z-10">
              <h3 className="heading-tight text-[1.65rem] font-medium leading-[1.15] text-white">
                Your front desk.{' '}
                <br />
                Always on.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                Every call, chat, and quote request handled cleanly—even after closing time.
              </p>
              <a
                href="#pricing"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors whitespace-nowrap"
              >
                Explore Pricing
              </a>
            </div>
          </article>

          {/* Right 2x3 minimal icon blocks */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {BENTO_FEATURES.map((feature) => (
              <article
                key={feature.id}
                className="flex flex-col justify-between rounded-xl border border-white/[0.14] bg-[#12161E] p-6"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.18] bg-white/[0.04]">
                  {renderFeatureIcon(feature.icon)}
                </div>
                <div className="mt-5">
                  <h3 className="text-[15px] font-medium tracking-[-0.015em] text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: 2-Column Comparison Card */}
      <section
        id="compare"
        aria-labelledby="compare-heading"
        className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow label="Side-By-Side Comparison" align="center" />
          <h2
            id="compare-heading"
            className="heading-tight mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-medium leading-[1.12] text-white"
          >
            Manual callbacks fall behind.{' '}
            <br />
            Here&apos;s what changes on day one.
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {/* Left muted card: Manual Follow-Up */}
          <article className="rounded-2xl border border-white/[0.14] bg-[#0D1016] p-7 sm:p-8">
            <h3 className="text-lg font-medium tracking-[-0.02em] text-[#A1A1AA]">
              Manual Follow-Up
            </h3>
            <p className="mt-1.5 text-xs text-[#A1A1AA]">
              Voicemail, missed rings, and scattered texts
            </p>
            <ul className="mt-7 space-y-4">
              {COMPARISON_MANUAL.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                >
                  <X
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Right highlighted slate card: With KCG Add-Ons */}
          <article className="relative overflow-hidden rounded-2xl border border-white/[0.22] bg-[#12161E] p-7 sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C25E2C]/80 to-transparent"
            />
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-5 w-5 shrink-0" />
              <h3 className="text-lg font-medium tracking-[-0.02em] text-white">
                With KCG Add-Ons
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-[#D4D4D8]">
              Always-on capture, instant reply, and one calm pipeline
            </p>
            <ul className="mt-7 space-y-4">
              {COMPARISON_KCG.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-white"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-white"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </>
  );
};
