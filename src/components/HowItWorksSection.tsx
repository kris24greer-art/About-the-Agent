import React, { useState } from 'react';
import { Check, MessageSquare, Zap } from 'lucide-react';
import { ASSETS } from '../data/showcaseContent';
import { Eyebrow } from './BrandMark';

interface MiniBackdropProps {
  imageSrc: string;
  objectPosition: string;
  children: React.ReactNode;
}

const FrostedBackdropFrame: React.FC<MiniBackdropProps> = ({
  imageSrc,
  objectPosition,
  children,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-t-xl border-b border-white/[0.14] dusk-fallback-card">
      {!imgError && (
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          width={1376}
          height={768}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`absolute inset-0 h-full w-full object-cover ${objectPosition} opacity-75`}
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A0D12]/35 via-[#0A0D12]/45 to-[#12161E]/95"
      />
      <div className="relative z-10 flex h-full w-full items-center justify-center p-5">
        {children}
      </div>
    </div>
  );
};

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="max-w-2xl">
        <Eyebrow label="How It Works" />
        <h2
          id="how-it-works-heading"
          className="heading-tight mt-4 text-[clamp(1.8rem,3.4vw,2.65rem)] font-medium leading-[1.12] text-white"
        >
          Three shifts that turn{' '}
          <br />
          missed calls into booked work.
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Card 1: After-Hours Capture */}
        <article className="flex flex-col overflow-hidden rounded-xl border border-white/[0.14] bg-[#12161E]">
          <FrostedBackdropFrame
            imageSrc={ASSETS.heroDusk}
            objectPosition="object-left"
          >
            <div className="w-full rounded-xl border border-white/[0.12] bg-[#0A0D12]/75 p-3.5 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px] text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <MessageSquare className="h-3.5 w-3.5 text-[#C25E2C]" aria-hidden="true" />
                  Web Chat
                </span>
                <span className="font-mono tabular-nums">9:40 PM</span>
              </div>
              <div className="mt-2.5 rounded-lg bg-white/[0.06] px-3 py-2 text-[11px] leading-snug text-[#E4E4E7]">
                &ldquo;Do you quote roof leaks in Medford?&rdquo;
              </div>
              <div className="mt-2 rounded-lg border border-white/[0.1] bg-[#12161E]/95 px-3 py-2 text-[11px] leading-snug text-white">
                &ldquo;Yes—share your address &amp; number and we&apos;ll call at 8 AM.&rdquo;
              </div>
            </div>
          </FrostedBackdropFrame>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-[17px] font-medium tracking-[-0.02em] text-white">
              After-Hours Capture
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              Visitors asking late-night pricing or service-area questions get accurate answers immediately—and you wake up to a warm lead summary.
            </p>
          </div>
        </article>

        {/* Card 2: Under-60-Sec Reply */}
        <article className="flex flex-col overflow-hidden rounded-xl border border-white/[0.14] bg-[#12161E]">
          <FrostedBackdropFrame
            imageSrc={ASSETS.ctaDusk}
            objectPosition="object-center"
          >
            <div className="w-full rounded-xl border border-white/[0.12] bg-[#0A0D12]/75 p-3.5 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px] text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <Zap className="h-3.5 w-3.5 text-[#C25E2C]" aria-hidden="true" />
                  Missed-Call SMS
                </span>
                <span className="font-mono tabular-nums text-[#E4E4E7]">0:24s</span>
              </div>
              <p className="mt-2.5 text-[11px] leading-snug text-[#E4E4E7]">
                Sorry we missed you—we&apos;re on a job. Text what you need and we&apos;ll reply right after.
              </p>
              <div className="mt-2.5 flex items-center justify-between border-t border-white/[0.08] pt-2 text-[10px] font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-1 text-white">
                  <Check className="h-3 w-3 text-[#C25E2C]" aria-hidden="true" />
                  Delivered
                </span>
                <span>STOP honored</span>
              </div>
            </div>
          </FrostedBackdropFrame>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-[17px] font-medium tracking-[-0.02em] text-white">
              Under-60-Sec Reply
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              When you can&apos;t answer on a ladder or with a client, an instant text and polite follow-up keeps the caller from dialing the next shop.
            </p>
          </div>
        </article>

        {/* Card 3: Every Quote Tracked */}
        <article className="flex flex-col overflow-hidden rounded-xl border border-white/[0.14] bg-[#12161E]">
          <FrostedBackdropFrame
            imageSrc={ASSETS.heroDusk}
            objectPosition="object-right"
          >
            <div className="w-full rounded-xl border border-white/[0.12] bg-[#0A0D12]/75 p-3.5 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px] text-[#A1A1AA]">
                <span className="font-medium text-white">Quote Pipeline</span>
                <span className="font-mono tabular-nums">4 stages</span>
              </div>
              <div className="mt-3 space-y-2">
                {[
                  { label: 'New', count: '4', pct: '85%' },
                  { label: 'Quoted', count: '3', pct: '64%' },
                  { label: 'Booked', count: '2', pct: '48%' },
                  { label: 'Won', count: '5', pct: '92%' },
                ].map((stage) => (
                  <div key={stage.label} className="space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-[#D4D4D8]">{stage.label}</span>
                      <span className="font-mono tabular-nums text-[#A1A1AA]">
                        {stage.count}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#94A3B8] to-white"
                        style={{ width: stage.pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FrostedBackdropFrame>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-[17px] font-medium tracking-[-0.02em] text-white">
              Every Quote Tracked
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              See every open estimate move cleanly from New to Quoted, Booked, and Won—so good jobs stop slipping through forgotten text threads.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};
