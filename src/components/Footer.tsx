import type { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onOpenBooking, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-2">
            <p className="font-display text-lg font-bold text-white tracking-tight">
              Meta Advantage
            </p>
            <p className="text-sm text-slate-400">
              Meta Advantage + Insiders · Meta + Insiders
            </p>
            <p className="text-xs text-slate-500 pt-1">
              © 2025 Meta Advantage. All rights reserved.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2">
            <p className="text-sm font-semibold text-white">Get In Touch</p>
            <p className="text-sm text-slate-400">
              For any questions, feel free to book a call.
            </p>
            <button
              type="button"
              onClick={onOpenBooking}
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 underline underline-offset-4 transition-colors cursor-pointer"
            >
              Book Your Strategy Session
            </button>
          </div>

          <div className="md:col-span-3 space-y-2">
            <p className="text-sm font-semibold text-white">Navigation</p>
            <div className="flex flex-col gap-1.5 text-sm text-slate-400">
              <a href="#methodology" className="hover:text-white transition-colors w-fit">
                Methodology
              </a>
              <a href="#pricing" className="hover:text-white transition-colors w-fit">
                Pricing
              </a>
              <a href="#case-studies" className="hover:text-white transition-colors w-fit">
                Case Studies
              </a>
              <a href="#clients" className="hover:text-white transition-colors w-fit">
                Clients
              </a>
              <a href="#faq" className="hover:text-white transition-colors w-fit">
                Frequently asked questions
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Privacy policy
            </button>
          </div>

          <p className="text-slate-500 max-w-2xl leading-relaxed">
            This site is not a part of the Facebook website or Facebook Inc. Additionally, this site is NOT endorsed by Facebook in any way. ‘Facebook’ is a trademark of Facebook, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
