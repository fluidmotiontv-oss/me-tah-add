import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, type FaqItem } from '../data/programData';

type CategoryFilter = 'All' | FaqItem['category'];

const CATEGORIES: CategoryFilter[] = ['All', 'Program', 'Compliance', 'Scaling', 'Billing'];

export function FaqSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [openIds, setOpenIds] = useState<string[]>([FAQS[0].id]);

  const filteredFaqs =
    filter === 'All' ? FAQS : FAQS.filter((item) => item.category === filter);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allVisibleOpen =
    filteredFaqs.length > 0 && filteredFaqs.every((item) => openIds.includes(item.id));

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      const visibleIds = new Set(filteredFaqs.map((item) => item.id));
      setOpenIds((prev) => prev.filter((id) => !visibleIds.has(id)));
    } else {
      const merged = new Set([...openIds, ...filteredFaqs.map((item) => item.id)]);
      setOpenIds(Array.from(merged));
    }
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-medium text-blue-800 mb-2">
              Program Details &amp; Expectations
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Frequently asked questions
            </h2>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-sm py-1"
          >
            {allVisibleOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg border border-slate-200 mb-8 w-fit">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === category
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Accessible Accordion List */}
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div key={faq.id} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => toggleItem(faq.id)}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 rounded-md"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-slate-900 group-hover:text-blue-800 transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-blue-800' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="pb-5 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed"
                  >
                    <p>{faq.answer}</p>
                    <p className="mt-2 text-xs text-slate-400">
                      Topic · {faq.category}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
