import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Layers, Lock, MessageSquareText, Sparkles } from 'lucide-react';
import {
  computeManifestoScrollProgress,
  computeOpticalDofCardState,
  computeWordIllumination,
  type GuidePathId,
} from '../utils/showcaseLogic';

const MANIFESTO_TEXT =
  "Most small businesses don't need ten flashy AI apps. They need one honest look at what actually saves hours—and what to skip.";

const MANIFESTO_WORDS = MANIFESTO_TEXT.split(' ');

interface PreviewArtifactCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  metric: string;
  path: GuidePathId;
  accent: 'copper' | 'alpine';
  icon: typeof Lock;
}

const PREVIEW_ARTIFACT_CARDS: readonly PreviewArtifactCard[] = [
  {
    id: 'vault',
    index: '01',
    title: 'Paid AI Privacy Vault',
    subtitle: 'Move crews off risky free logins so client bids stay private.',
    metric: '$20–$200/mo direct',
    path: 'path1',
    accent: 'copper',
    icon: Lock,
  },
  {
    id: 'sprint',
    index: '02',
    title: '1-Week Launch Sprint',
    subtitle: 'Hands-on team workshops built on your real quotes & emails.',
    metric: '~3.5–4 live hrs',
    path: 'path1',
    accent: 'copper',
    icon: Sparkles,
  },
  {
    id: 'instant-reply',
    index: '03',
    title: '60-Sec Instant Reply',
    subtitle: 'Plain-English missed-call SMS & web follow-up (voice bots OFF).',
    metric: 'Under 1 min',
    path: 'path2',
    accent: 'alpine',
    icon: MessageSquareText,
  },
  {
    id: 'autopilot',
    index: '04',
    title: 'Operations Autopilot',
    subtitle: 'Visual 4-stage deal funnel, shared inbox & quiet-hours nudges.',
    metric: 'New → Won',
    path: 'path2',
    accent: 'alpine',
    icon: Layers,
  },
];

interface EditorialManifestoBandProps {
  onSelectPath: (path: GuidePathId, scrollTargetId?: 'choose-path' | 'path-journey') => void;
}

export const EditorialManifestoBand: React.FC<EditorialManifestoBandProps> = ({
  onSelectPath,
}) => {
  const manifestoRef = useRef<HTMLDivElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [manifestoProgress, setManifestoProgress] = useState(0.22);
  const [stripFocusProgress, setStripFocusProgress] = useState(0.18);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    if (prefersReduced) {
      setManifestoProgress(1);
      setStripFocusProgress(1);
      return;
    }

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const vh = window.innerHeight || 900;

      if (manifestoRef.current) {
        const mRect = manifestoRef.current.getBoundingClientRect();
        const nextManifesto = computeManifestoScrollProgress(mRect.top, mRect.height, vh);
        setManifestoProgress((prev) =>
          Math.abs(prev - nextManifesto) < 0.004 ? prev : nextManifesto,
        );
      }

      if (stripRef.current) {
        const sRect = stripRef.current.getBoundingClientRect();
        const nextStrip = computeManifestoScrollProgress(sRect.top, sRect.height, vh);
        setStripFocusProgress((prev) =>
          Math.abs(prev - nextStrip) < 0.004 ? prev : nextStrip,
        );
      }
    };

    const scheduleMeasure = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    return () => {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="editorial-manifesto"
      aria-label="Field guide manifesto and core capabilities"
      className="relative border-t border-white/10 bg-[#07080A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 1. Word-by-Word Scroll-Illuminated Manifesto */}
        <div
          ref={manifestoRef}
          data-testid="editorial-manifesto-text"
          data-progress={Math.round(manifestoProgress * 100)}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
            THE FIELD GUIDE PREMISE
          </p>
          <p className="mt-6 text-2xl font-semibold leading-[1.15] tracking-[-0.03em] sm:text-4xl lg:text-[42px]">
            {MANIFESTO_WORDS.map((word, index) => {
              const illumination = reducedMotion
                ? 1
                : computeWordIllumination(index, MANIFESTO_WORDS.length, manifestoProgress);
              const opacity = 0.2 + illumination * 0.8;
              return (
                <React.Fragment key={`${word}-${index}`}>
                  <span
                    className="inline-block transition-opacity duration-150 will-change-[opacity]"
                    style={{
                      color: '#EDEBE6',
                      opacity,
                    }}
                  >
                    {word}
                  </span>
                  {index < MANIFESTO_WORDS.length - 1 ? ' ' : ''}
                </React.Fragment>
              );
            })}
          </p>
        </div>

        {/* 2. Optical Depth-of-Field Floating Preview Strip (Afterscroll + Orbital) */}
        <div
          ref={stripRef}
          data-testid="optical-dof-strip"
          data-focus={Math.round(stripFocusProgress * 100)}
          className="perspective-stage mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {PREVIEW_ARTIFACT_CARDS.map((card, index) => {
            const IconComponent = card.icon;
            const isCopper = card.accent === 'copper';
            const acceleratedFocus = Math.min(1, stripFocusProgress * 1.55);
            const dof = reducedMotion
              ? { translateZPx: 0, translateYPx: 0, rotateXDeg: 0, blurPx: 0, opacity: 1 }
              : computeOpticalDofCardState(index, PREVIEW_ARTIFACT_CARDS.length, acceleratedFocus);

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectPath(card.path, 'path-journey')}
                className={`group flex flex-col justify-between rounded-2xl border bg-[#10141C]/92 p-5 text-left transition-[border-color,background-color] duration-200 ${
                  isCopper
                    ? 'border-white/12 hover:border-[#E07A48]/60 hover:bg-[#141822]'
                    : 'border-white/12 hover:border-[#38BDF8]/60 hover:bg-[#141822]'
                }`}
                style={{
                  transform: reducedMotion
                    ? 'none'
                    : `translate3d(0, ${dof.translateYPx}px, ${dof.translateZPx}px) rotateX(${dof.rotateXDeg}deg)`,
                  filter: reducedMotion || dof.blurPx <= 0.05 ? 'none' : `blur(${dof.blurPx}px)`,
                  opacity: dof.opacity,
                  willChange: reducedMotion ? 'auto' : 'transform, filter, opacity',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${
                        isCopper
                          ? 'border-[#E07A48]/35 bg-[#1B1310] text-[#E07A48]'
                          : 'border-[#38BDF8]/35 bg-[#0D1A2B] text-[#38BDF8]'
                      }`}
                    >
                      <IconComponent className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="tabular-nums text-[11px] font-semibold tracking-[0.14em] text-[#A1A1AA]">
                      ({card.index})
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold tracking-tight text-[#EDEBE6]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{card.subtitle}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs font-semibold">
                  <span className={`tabular-nums ${isCopper ? 'text-[#E07A48]' : 'text-[#38BDF8]'}`}>
                    {card.metric}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
