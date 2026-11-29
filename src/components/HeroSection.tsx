import { HERO_MEDIA, HERO_METRICS } from '../data/programData';
import { ResilientImage } from './ResilientImage';
import { StrategySessionButton } from './StrategySessionButton';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-slate-200 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-column balanced split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              {/* Clean unboxed typographic metadata */}
              <p className="text-sm font-medium text-slate-600 mb-4 flex flex-wrap items-center gap-2">
                <span>For Founders &amp; CMOs Who Need Reliable Paid Traffic In 2026</span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="text-blue-800 font-semibold">Meta Advantage + Insiders</span>
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-slate-900 leading-[1.08] text-balance mb-6">
                Discover How To Scale Your Meta Ads Without the Hassle of Restrictions
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                For brands spending $100k+ per month on Meta ads in highly-regulated industries. Join Meta Advantage and let our team work with you 1-on-1 to build resilient, compliant campaigns that stay live and profitable.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <StrategySessionButton
                  onTrigger={onOpenBooking}
                  variant="hero"
                />

                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 bg-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
                >
                  View Program Pricing
                </a>
              </div>

              <p className="text-sm text-slate-600 tabular-nums">
                <span className="font-semibold text-slate-900">$2,995</span> to get started
                <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
                Then <span className="font-semibold text-slate-900">$1,500</span> per month
                <span aria-hidden="true" className="mx-2 text-slate-400">·</span>
                <span>Month-to-month</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              <ResilientImage
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                fallbackLabel="Meta Advantage Executive Advisory"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                <p className="text-xs font-mono tracking-wide text-slate-300 mb-1">
                  1-on-1 Media &amp; Compliance Advisory
                </p>
                <p className="font-display text-base sm:text-lg font-semibold text-white">
                  Infrastructure hardening, pre-flight creative QA, and direct escalation support.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column benchmark strip below hero split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono text-2xl font-semibold text-slate-900 tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-slate-800">{metric.label}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
