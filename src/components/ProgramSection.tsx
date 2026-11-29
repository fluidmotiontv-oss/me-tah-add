import { useState } from 'react';
import { Check } from 'lucide-react';
import { CAPABILITIES, PROGRAM_PHASES } from '../data/programData';
import { StrategySessionButton } from './StrategySessionButton';

interface ProgramSectionProps {
  onOpenBooking: () => void;
}

export function ProgramSection({ onOpenBooking }: ProgramSectionProps) {
  const [selectedPhase, setSelectedPhase] = useState<'onboarding' | 'monthly'>('onboarding');
  const activePhase = PROGRAM_PHASES[selectedPhase];

  return (
    <>
      {/* Section 2: Mechanism / Asymmetric Bento Grid */}
      <section id="methodology" className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-blue-800 mb-2">
              How Meta Advantage Protects Paid Growth
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance mb-4">
              Built to Keep High-Spend Ad Accounts Live and Profitable
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Most performance agencies focus solely on media buying until an automated ban shuts off 80% of revenue overnight. We pair compliance engineering with 1-on-1 scaling advisory.
            </p>
          </div>

          {/* Asymmetric 3-column bento layout (col-span-2 + col-span-1) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((item) => (
              <article
                key={item.index}
                className={`p-6 sm:p-8 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between ${
                  item.span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900 mb-3">
                    <span className="font-mono text-blue-800 mr-2 tabular-nums">{item.index}</span>
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed mb-3">
                    {item.summary}
                  </p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed pt-4 border-t border-slate-200/80">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Meta AdVantage Membership & Pricing */}
      <section id="pricing" className="py-16 sm:py-24 bg-slate-900 text-slate-100 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-medium text-blue-400 mb-2">
                  Meta AdVantage · Program Membership
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-4">
                  Transparent Pricing for High-Volume Advertisers
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  No percentage-of-spend taxes or rigid annual lock-ins. Start with a complete forensic setup, then retain our team month-to-month as your dedicated compliance and scaling partner.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-slate-800/70 border border-slate-700 space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-700 pb-4">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Initial Onboarding</p>
                    <p className="text-xs text-slate-400 mt-0.5">Only $2995 to get started</p>
                  </div>
                  <p className="font-mono text-3xl font-semibold text-white tabular-nums">
                    $2,995
                  </p>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-300">Ongoing Advisory</p>
                    <p className="text-xs text-slate-400 mt-0.5">Then $1500 per month</p>
                  </div>
                  <p className="font-mono text-2xl font-semibold text-white tabular-nums">
                    $1,500<span className="text-sm font-sans font-normal text-slate-400"> / mo</span>
                  </p>
                </div>
              </div>

              <StrategySessionButton
                onTrigger={onOpenBooking}
                variant="pricing"
                className="w-full sm:w-auto"
              />
            </div>

            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-xl bg-slate-800/50 border border-slate-700">
                {/* Interactive Segmented Control */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-700">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Inspect Deliverables</p>
                    <h3 className="font-display text-lg font-semibold text-white mt-0.5">
                      {activePhase.cadence}
                    </h3>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Program phase deliverables"
                    className="inline-flex items-center p-1 bg-slate-900 rounded-lg border border-slate-700 self-start"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedPhase === 'onboarding'}
                      onClick={() => setSelectedPhase('onboarding')}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedPhase === 'onboarding'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Step 1: Onboarding ($2,995)
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedPhase === 'monthly'}
                      onClick={() => setSelectedPhase('monthly')}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedPhase === 'monthly'
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      Step 2: Monthly ($1,500/mo)
                    </button>
                  </div>
                </div>

                <div className="pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                    <p className="font-display text-lg font-semibold text-white">
                      {activePhase.headline}
                    </p>
                    <span className="font-mono text-xl font-semibold text-blue-400 tabular-nums">
                      {activePhase.price}
                    </span>
                  </div>

                  <ul className="space-y-3.5">
                    {activePhase.items.map((deliverable) => (
                      <li key={deliverable} className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                        <Check className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
