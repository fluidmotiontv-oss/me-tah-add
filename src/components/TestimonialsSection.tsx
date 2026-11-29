import { ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/programData';
import { ResilientImage } from './ResilientImage';

interface TestimonialsSectionProps {
  onOpenBooking: () => void;
}

export function TestimonialsSection({ onOpenBooking }: TestimonialsSectionProps) {
  return (
    <section id="clients" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-800 mb-2">
              Verified Client Outcomes
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              What our clients are saying
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 focus-visible:ring-offset-2"
          >
            <span>Schedule a Call</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="p-6 sm:p-7 rounded-xl bg-white border border-slate-200 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                {/* Quantified outcome header */}
                <div className="pb-4 border-b border-slate-200 flex items-baseline justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500">{item.metricLabel}</span>
                  <span className="font-mono text-lg font-semibold text-blue-800 tabular-nums">
                    {item.metricValue}
                  </span>
                </div>

                {/* Quote */}
                <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  “{item.quote}”
                </blockquote>

                {/* Concrete Before / Outcome summary */}
                <div className="space-y-2 pt-2 text-xs text-slate-600 leading-relaxed">
                  <p>
                    <span className="font-semibold text-slate-800">Before: </span>
                    {item.before}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">Outcome: </span>
                    {item.outcome}
                  </p>
                </div>
              </div>

              {/* Attributable author lockup */}
              <div className="pt-4 border-t border-slate-200 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                  <ResilientImage
                    src={item.portraitUrl}
                    alt={`${item.name}, ${item.role} at ${item.company}`}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-slate-900 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-600 truncate">
                    {item.role} · {item.company}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{item.vertical}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
