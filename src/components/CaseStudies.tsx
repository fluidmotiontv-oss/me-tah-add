import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CASE_STUDIES, type CaseStudyItem } from '../data/programData';
import { StrategySessionButton } from './StrategySessionButton';

interface CaseStudiesProps {
  onOpenBooking: () => void;
}

type VerticalFilter = 'All' | CaseStudyItem['vertical'];

const VERTICALS: VerticalFilter[] = ['All', 'Telehealth', 'FinTech', 'Nutraceuticals'];

export function CaseStudies({ onOpenBooking }: CaseStudiesProps) {
  const [selectedVertical, setSelectedVertical] = useState<VerticalFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(CASE_STUDIES[0].id);

  const visibleStudies =
    selectedVertical === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.vertical === selectedVertical);

  const togglePlaybook = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="case-studies" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-800 mb-2">
              Case Studies · Regulated Industry Scenarios
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance mb-3">
              Representative Results Across High-Scrutiny Verticals
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Illustrative client benchmarks demonstrating how compliance architecture and pre-flight creative QA translate into sustained scale and rapid recovery.
            </p>
          </div>

          {/* Interactive Vertical Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter case studies by vertical"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            {VERTICALS.map((vertical) => (
              <button
                key={vertical}
                type="button"
                role="tab"
                aria-selected={selectedVertical === vertical}
                onClick={() => setSelectedVertical(vertical)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedVertical === vertical
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {vertical}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleStudies.map((study) => {
            const isExpanded = expandedId === study.id;
            return (
              <article
                key={study.id}
                className="p-6 sm:p-7 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  {/* Unboxed static metadata with typographic separators */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-800">{study.vertical}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{study.monthlySpend}</span>
                    <span aria-hidden="true">·</span>
                    <span>{study.timeframe}</span>
                  </div>

                  {/* Dominant quantified metric */}
                  <div className="pb-4 border-b border-slate-200">
                    <p className="font-mono text-2xl font-semibold text-blue-800 tabular-nums tracking-tight">
                      {study.headlineMetric}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-slate-900 mt-2 leading-snug">
                      {study.title}
                    </h3>
                  </div>

                  {/* Before / Remediation */}
                  <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                    <p>
                      <span className="font-semibold text-slate-900">Challenge: </span>
                      {study.challenge}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">Execution: </span>
                      {study.remediation}
                    </p>
                  </div>

                  {/* Secondary quantified metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                    {study.secondaryMetrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                          {metric.value}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Compliance Playbook Toggle */}
                <div className="pt-3 border-t border-slate-200">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => togglePlaybook(study.id)}
                    className="w-full flex items-center justify-between gap-3 py-1.5 text-xs font-semibold text-slate-800 hover:text-blue-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-sm"
                  >
                    <span>{isExpanded ? 'Hide Compliance Breakdown' : 'View Compliance Breakdown'}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-150 ${
                        isExpanded ? 'rotate-180 text-blue-800' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <ol className="mt-3 space-y-2 text-xs text-slate-600 leading-relaxed">
                      {study.steps.map((step, idx) => (
                        <li key={step} className="flex items-start gap-2">
                          <span className="font-mono font-semibold text-blue-800 tabular-nums shrink-0">
                            0{idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA strip paired immediately with social proof */}
        <div className="mt-10 p-6 sm:p-8 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <p className="font-display text-lg font-semibold text-white">
              Want a 1-on-1 compliance and scaling roadmap for your vertical?
            </p>
            <p className="text-sm text-slate-300">
              Review your Business Manager architecture and ad creatives directly with our team.
            </p>
          </div>
          <StrategySessionButton
            onTrigger={onOpenBooking}
            variant="pricing"
          />
        </div>
      </div>
    </section>
  );
}
