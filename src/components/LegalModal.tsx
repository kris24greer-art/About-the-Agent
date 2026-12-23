import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { CONTACT_LINKS } from '../data/showcaseContent';

export type LegalTabId = 'privacy' | 'terms' | 'accessibility' | 'sms';

interface LegalModalProps {
  isOpen: boolean;
  activeTab: LegalTabId;
  onChangeTab: (tab: LegalTabId) => void;
  onClose: () => void;
}

const TABS: readonly { id: LegalTabId; label: string }[] = [
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'sms', label: 'SMS/Data Notice' },
];

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  activeTab,
  onChangeTab,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.18] bg-[#12161E] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.1] px-6 py-4">
          <h2
            id="legal-modal-title"
            className="text-base font-semibold tracking-[-0.02em] text-white"
          >
            Legal, Privacy &amp; Compliance
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close legal information dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/35 bg-white/[0.06] text-white transition-colors hover:border-white/60 hover:bg-white/[0.12]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Legal sections"
          className="flex flex-wrap items-center gap-1 border-b border-white/[0.12] bg-[#0D1016] px-6 py-2.5"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`legal-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="legal-modal-tabpanel"
                onClick={() => onChangeTab(tab.id)}
                className={`min-h-[36px] whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-white bg-white text-[#0A0D12]'
                    : 'border-transparent text-[#D4D4D8] hover:border-white/30 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id="legal-modal-tabpanel"
          role="tabpanel"
          aria-labelledby={`legal-tab-${activeTab}`}
          className="overflow-y-auto px-6 py-6 text-sm leading-relaxed text-[#D4D4D8]"
        >
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-white">
                Privacy Policy &amp; Zero Tracking Cookies
              </h3>
              <p>
                This {CONTACT_LINKS.guideName} uses zero third-party advertising trackers, zero
                behavioral analytics pixels, and zero tracking cookies. Your 30-second fit check
                selections and interactive previews run strictly in your browser and are never sent
                to a server.
              </p>
              <h4 className="pt-2 text-sm font-semibold text-white">
                Oregon Consumer Privacy Act (OCPA) Rights
              </h4>
              <p>
                Under the Oregon Consumer Privacy Act (OCPA), Oregon residents have the right to
                confirm whether personal data is being processed, request access to or correction of
                personal data, obtain a portable copy, and request deletion of personal data
                collected through KCG Consulting client services.
              </p>
              <p>
                To submit a request, email{' '}
                <a
                  href={`mailto:${CONTACT_LINKS.email}`}
                  className="text-white underline underline-offset-4 hover:text-[#D4D4D8]"
                >
                  {CONTACT_LINKS.email}
                </a>{' '}
                or call{' '}
                <a
                  href={CONTACT_LINKS.phoneHref}
                  aria-label={`Call KCG Consulting at ${CONTACT_LINKS.phoneDisplay}`}
                  className="text-white underline underline-offset-4 hover:text-[#D4D4D8]"
                >
                  {CONTACT_LINKS.phoneDisplay}
                </a>
                .
              </p>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-white">Terms of Use</h3>
              <p>
                This site is an informational field guide for KCG Consulting (
                {CONTACT_LINKS.location}). Path 1 (AI Team Training &amp; Monthly Advisory) requires
                a paid business AI workspace ($20–$200/mo billed directly by your AI provider). Path
                2 pricing (Tier 1 Essential Website, Tier 2 Growth Website + Instant Lead Reply,
                Operations Autopilot, and Tier 3 Full Local Authority) and any Client Bundle Perk
                discounts are confirmed in a written service agreement prior to billing.
              </p>
              <p>
                Interactive Fit Check results, sample Instant Lead Reply flows, Operations Autopilot
                previews, and the three Southern Oregon weekly time-block examples are strictly
                fictional illustrative demos (no live API calls are made). Cited 2025–2026 research
                links directly to its original third-party publication.
              </p>
              <p className="text-xs text-[#A1A1AA]">
                Questions? {CONTACT_LINKS.ownerName} · {CONTACT_LINKS.companyName} ·{' '}
                {CONTACT_LINKS.location} · {CONTACT_LINKS.email}
              </p>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-white">
                Accessibility Commitment (WCAG 2.1 AA)
              </h3>
              <p>
                KCG Consulting builds this field guide to meet WCAG 2.1 AA standards—including
                verified dark-mode text and control contrast, keyboard-navigable tabs and dialogs,
                visible focus outlines, a skip-to-main-content link, accessible tap-to-call phone
                links, and reduced-motion support that cleanly disables 3D scroll motion.
              </p>
              <p>
                If you hit any barrier reading or using this guide, call{' '}
                <a
                  href={CONTACT_LINKS.phoneHref}
                  aria-label={`Call KCG Consulting at ${CONTACT_LINKS.phoneDisplay}`}
                  className="text-white underline underline-offset-4 hover:text-[#D4D4D8]"
                >
                  {CONTACT_LINKS.phoneDisplay}
                </a>{' '}
                or email{' '}
                <a
                  href={`mailto:${CONTACT_LINKS.email}`}
                  className="text-white underline underline-offset-4 hover:text-[#D4D4D8]"
                >
                  {CONTACT_LINKS.email}
                </a>{' '}
                and we will resolve it promptly.
              </p>
            </div>
          )}

          {activeTab === 'sms' && (
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-white">
                SMS Compliance, Oregon HB 3865 &amp; AI Data Privacy
              </h3>
              <p>
                KCG Consulting configures Instant Lead Reply and Operations Autopilot messaging with
                safeguards aligned with Oregon HB 3865 and federal TCPA/A2P 10DLC guidelines.
              </p>
              <ul className="list-disc space-y-2 pl-5 text-[#D4D4D8]">
                <li>
                  <strong className="font-semibold text-white">
                    Explicit Opt-In &amp; Instant STOP:
                  </strong>{' '}
                  Automated follow-ups require customer opt-in, clearly identify your business, and
                  suppress future texts immediately upon replying{' '}
                  <strong className="font-bold text-white">STOP</strong>.
                </li>
                <li>
                  <strong className="font-semibold text-white">Oregon HB 3865 Quiet Hours:</strong>{' '}
                  Automated follow-up SMS messages send only within 8:30 AM–7:30 PM PT; messages
                  triggered outside those hours queue automatically for the next permitted window.
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Private Paid Business AI Plans:
                  </strong>{' '}
                  Path 1 training uses paid business workspaces so customer names, invoices, and job
                  files stay out of public model training.
                </li>
              </ul>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end border-t border-white/[0.1] bg-[#0D1016] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-5 py-2 text-xs font-semibold text-[#0A0D12] transition-colors hover:bg-white/90"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
