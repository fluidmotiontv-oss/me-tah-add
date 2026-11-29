import { BookingForm } from './BookingForm';

export function BookingSection() {
  return (
    <section id="book-call" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-blue-800 mb-2">
                Get In Touch · Strategy Session
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-4">
                Ready to Take Your Meta Ads to the Next Level?
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Don’t miss out on building the full potential of your Meta ad campaigns. Let’s work together to scale your ads and get results that last.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">What we cover on your 30-minute call:</p>
              <ul className="space-y-2 leading-relaxed">
                <li>1. Forensic review of your current Business Manager &amp; account health</li>
                <li>2. Identification of creative or landing-page policy triggers</li>
                <li>3. Roadmap to scale reliably past $10,000/day in 2026</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
