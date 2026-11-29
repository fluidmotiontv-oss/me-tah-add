import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'terms' | 'privacy' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isTerms = docType === 'terms';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
    >
      <div className="fixed inset-0" aria-hidden="true" onClick={onClose} />

      <div className="relative z-10 w-full max-w-xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <h2 id="legal-modal-title" className="font-display text-lg font-bold text-slate-900">
            {isTerms ? 'Terms of Service' : 'Privacy Policy'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-slate-600 leading-relaxed max-h-[70vh] overflow-y-auto">
          {isTerms ? (
            <>
              <p>
                <strong className="text-slate-900">1. Advisory Scope:</strong> Meta Advantage provides 1-on-1 paid media compliance advisory, Business Manager infrastructure audits, and creative pre-flight review services. Participation begins with a one-time onboarding engagement ($2,995) followed by an ongoing month-to-month advisory retainer ($1,500/month).
              </p>
              <p>
                <strong className="text-slate-900">2. Platform Compliance:</strong> Clients remain responsible for maintaining accurate business verification details and adhering to applicable advertising laws and platform terms. Meta Advantage does not guarantee uninterrupted automated approval by third-party platforms.
              </p>
              <p>
                <strong className="text-slate-900">3. Cancellation:</strong> Ongoing monthly memberships may be cancelled at any time with 14 days prior written notice before the upcoming billing date.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong className="text-slate-900">1. Information Collected:</strong> When you book a strategy session, we collect your name, work email address, website URL, monthly spend tier, and industry vertical solely to evaluate fit and prepare your pre-call compliance review.
              </p>
              <p>
                <strong className="text-slate-900">2. Confidentiality:</strong> All Business Manager structures, ad creatives, landing pages, and spend figures shared during strategy sessions or active engagements are treated as strictly confidential client information and are never sold or shared with third parties.
              </p>
              <p>
                <strong className="text-slate-900">3. Data Requests:</strong> You may request modification or deletion of your inquiry records at any time by contacting our team prior to or following your strategy call.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
