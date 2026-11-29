import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import { STRATEGY_SLOTS } from '../data/programData';

interface BookingFormProps {
  compact?: boolean;
  onSuccess?: () => void;
}

const SPEND_TIERS = [
  '$50k – $100k / mo',
  '$100k – $250k / mo',
  '$250k – $500k / mo',
  '$500k+ / mo',
];

const VERTICALS = [
  'Telehealth / Medical',
  'Supplements / Nutraceuticals',
  'FinTech / Personal Finance',
  'High-Ticket Education / Coaching',
  'Other Regulated Vertical',
];

export function BookingForm({ compact = false }: BookingFormProps) {
  const [selectedDay, setSelectedDay] = useState(STRATEGY_SLOTS[0].day);
  const [selectedTime, setSelectedTime] = useState(STRATEGY_SLOTS[0].times[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyUrl, setCompanyUrl] = useState('');
  const [monthlySpend, setMonthlySpend] = useState(SPEND_TIERS[1]);
  const [vertical, setVertical] = useState(VERTICALS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeDaySlot =
    STRATEGY_SLOTS.find((slot) => slot.day === selectedDay) ?? STRATEGY_SLOTS[0];

  const handleDaySelect = (day: string) => {
    setSelectedDay(day);
    const nextSlot = STRATEGY_SLOTS.find((s) => s.day === day);
    if (nextSlot && !nextSlot.times.includes(selectedTime)) {
      setSelectedTime(nextSlot.times[0]);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setError('');
  };

  if (submitted) {
    return (
      <div className="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 text-slate-900 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Strategy Session Confirmed
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              A calendar invitation and pre-call audit checklist have been prepared for{' '}
              <span className="font-semibold text-slate-900">{email}</span>.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-slate-500">Scheduled Window</p>
            <p className="font-mono font-medium text-slate-900 mt-0.5">
              {selectedDay} · {selectedTime}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Account Profile</p>
            <p className="font-medium text-slate-900 mt-0.5">
              {vertical} · {monthlySpend}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-slate-500">
            Program terms: $2,995 onboarding · $1,500/month ongoing.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="text-sm font-semibold text-blue-800 hover:text-blue-900 underline underline-offset-4 cursor-pointer"
          >
            Modify booking details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-xl bg-white border border-slate-200 text-slate-900 ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      } space-y-6`}
    >
      {/* Step 1: Date & Time Selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-blue-800" aria-hidden="true" />
            <span>Select a 1-on-1 Strategy Session Window</span>
          </label>
          <span className="text-xs text-slate-500">30 min · Zoom</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STRATEGY_SLOTS.map((slot) => (
            <button
              key={slot.day}
              type="button"
              onClick={() => handleDaySelect(slot.day)}
              className={`px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                selectedDay === slot.day
                  ? 'bg-blue-800 text-white border-blue-800'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {slot.day}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {activeDaySlot.times.map((time) => (
            <button
              key={time}
              type="button"
              onClick={() => setSelectedTime(time)}
              className={`px-2.5 py-2 text-xs font-mono font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                selectedTime === time
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Founder / CMO Contact Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Full Name *
          </label>
          <input
            id="booking-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
          />
        </div>

        <div>
          <label htmlFor="booking-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Work Email *
          </label>
          <input
            id="booking-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
          />
        </div>

        <div>
          <label htmlFor="booking-spend" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Monthly Meta Ad Spend
          </label>
          <select
            id="booking-spend"
            value={monthlySpend}
            onChange={(e) => setMonthlySpend(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
          >
            {SPEND_TIERS.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="booking-vertical" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Industry Vertical
          </label>
          <select
            id="booking-vertical"
            value={vertical}
            onChange={(e) => setVertical(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
          >
            {VERTICALS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="booking-url" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Brand Website (Optional)
          </label>
          <input
            id="booking-url"
            type="url"
            value={companyUrl}
            onChange={(e) => setCompanyUrl(e.target.value)}
            placeholder="https://yourbrand.com"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
          />
        </div>

        <div>
          <label htmlFor="booking-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
            Primary Restriction / Goal (Optional)
          </label>
          <input
            id="booking-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Ad rejections, BM stability at $10k/day"
            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-xs text-slate-500 tabular-nums">
          $2,995 onboarding · $1,500/mo ongoing
        </p>

        <button
          type="submit"
          className="px-6 py-3.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 focus-visible:ring-offset-2"
        >
          BOOK YOUR CALL
        </button>
      </div>
    </form>
  );
}
