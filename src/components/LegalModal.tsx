import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { CONTACT_LINKS } from '../data/showcaseContent';

export type LegalTabId = 'privacy' | 'sms' | 'terms';

interface LegalModalProps {
  isOpen: boolean;
  activeTab: LegalTabId;
  onChangeTab: (tab: LegalTabId) => void;
  onClose: () => void;
}

const TABS: readonly { id: LegalTabId; label: string }[] = [
  { id: 'privacy', label: 'Privacy & OCPA' },
  { id: 'sms', label: 'SMS & STOP Rules' },
  { id: 'terms', label: 'Terms of Use' },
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
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-[#12161E] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/35 bg-white/[0.06] text-white hover:border-white/60 hover:bg-white/[0.12] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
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
                className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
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

        {/* Body */}
        <div
          id="legal-modal-tabpanel"
          role="tabpanel"
          aria-labelledby={`legal-tab-${activeTab}`}
          className="overflow-y-auto px-6 py-6 text-sm leading-relaxed text-[#D4D4D8]"
        >
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h3 className="text-base font-medium text-white">
                Privacy Policy &amp; Zero Tracking Cookies
              </h3>
              <p>
                This KCG Consulting showcase page uses zero third-party advertising trackers, zero behavioral analytics pixels, and zero tracking cookies. No personal data is collected simply by browsing this page.
              </p>
              <h4 className="pt-2 text-sm font-medium text-white">
                Oregon Consumer Privacy Act (OCPA) Rights
              </h4>
              <p>
                Under the Oregon Consumer Privacy Act (OCPA), Oregon residents have the right to confirm whether personal data is being processed, request access to or correction of personal data, obtain a portable copy, and request deletion of personal data collected through KCG Consulting client services.
              </p>
              <p>
                To submit an access, correction, or deletion request, email{' '}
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
                . Verified deletion requests are processed promptly in accordance with Oregon law.
              </p>
            </div>
          )}

          {activeTab === 'sms' && (
            <div className="space-y-4">
              <h3 className="text-base font-medium text-white">
                SMS STOP Compliance &amp; Oregon HB 3865 Quiet Hours
              </h3>
              <p>
                KCG Consulting configures the Lead Pipeline &amp; Two-Way Inbox add-on with carrier-compliant messaging safeguards aligned with Oregon HB 3865 and federal TCPA/A2P 10DLC guidelines.
              </p>
              <ul className="list-disc space-y-2 pl-5 text-[#D4D4D8]">
                <li>
                  <strong className="font-medium text-white">Instant Opt-Out (STOP):</strong> Replying <span className="font-mono text-white">STOP</span> immediately suppresses future automated SMS messages for that number with a single confirmation receipt.
                </li>
                <li>
                  <strong className="font-medium text-white">Oregon Quiet Hours:</strong> Automated promotional and follow-up SMS nudges are restricted to between 8:00 AM and 8:00 PM recipient local time; messages triggered outside those hours queue automatically for the next permitted daytime window.
                </li>
                <li>
                  <strong className="font-medium text-white">Consent &amp; Identification:</strong> Messages clearly identify the local business and never sell or share mobile opt-in data with third-party marketers.
                </li>
              </ul>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h3 className="text-base font-medium text-white">Terms of Use</h3>
              <p>
                This website is an informational showcase for optional automation add-ons offered by KCG Consulting (Central Point, Oregon). Add-on pricing displayed here ($400 setup + $99/mo for 24/7 AI Receptionist; $500 setup + $149/mo for Lead Pipeline &amp; Two-Way Inbox) applies as optional upgrades alongside KCG Consulting base plans (Tier 1, Tier 2, or Tier 3) with a 6-month initial commitment (month-to-month after with 30-day notice), finalized in a written service agreement prior to billing.
              </p>
              <p>
                Interactive AI prompts, sample responses, owner SMS summaries, and the six Sample Workflow Previews on this page are fictional illustrative examples only (no live API calls are made). Real quotes, estimates, and scheduling availability vary by business scope and are confirmed directly after inquiry; published industry statistics cite their original third-party research sources.
              </p>
              <p className="text-xs text-[#A1A1AA]">
                Questions? Contact KCG Consulting · {CONTACT_LINKS.location} ·{' '}
                {CONTACT_LINKS.email}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-white/[0.08] bg-[#0D1016] px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-white px-5 py-2 text-xs font-semibold text-[#0A0D12] hover:bg-white/90 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
