import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface StrategySessionButtonProps {
  onTrigger: () => void;
  label?: string;
  successLabel?: string;
  variant?: 'hero' | 'pricing' | 'navbar';
  className?: string;
}

export function StrategySessionButton({
  onTrigger,
  label = 'Book Your Strategy Session',
  successLabel = 'Opening Scheduler',
  variant = 'hero',
  className = '',
}: StrategySessionButtonProps) {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    if (isConfirmed) return;
    setIsConfirmed(true);

    timerRef.current = window.setTimeout(() => {
      onTrigger();
      timerRef.current = window.setTimeout(() => {
        setIsConfirmed(false);
      }, 220);
    }, 380);
  };

  const variantClasses = {
    hero: isConfirmed
      ? 'bg-emerald-700 text-white px-6 py-3.5 text-base focus-visible:ring-emerald-700 focus-visible:ring-offset-2'
      : 'bg-blue-800 hover:bg-blue-900 text-white px-6 py-3.5 text-base focus-visible:ring-blue-800 focus-visible:ring-offset-2',
    pricing: isConfirmed
      ? 'bg-emerald-600 text-white px-6 py-3.5 text-base focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900'
      : 'bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 text-base focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900',
    navbar: isConfirmed
      ? 'bg-emerald-700 text-white px-4 py-2.5 text-sm focus-visible:ring-emerald-700 focus-visible:ring-offset-2'
      : 'bg-blue-800 hover:bg-blue-900 text-white px-4 py-2.5 text-sm focus-visible:ring-blue-800 focus-visible:ring-offset-2',
  }[variant];

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
      aria-live="polite"
      className={`relative inline-flex items-center justify-center gap-2.5 font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${variantClasses} ${className}`}
    >
      {/* Hidden sizing spacer prevents horizontal layout shift during transition */}
      <span className="invisible inline-flex items-center gap-2.5" aria-hidden="true">
        <span>{label}</span>
        {variant !== 'navbar' && <ArrowRight className="w-4 h-4" />}
      </span>

      <AnimatePresence mode="wait" initial={false}>
        {isConfirmed ? (
          <motion.span
            key="confirmed"
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 inline-flex items-center justify-center gap-2"
          >
            <motion.span
              initial={{ scale: 0.5, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center justify-center"
            >
              <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </motion.span>
            <span>{successLabel}</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 inline-flex items-center justify-center gap-2.5"
          >
            <span>{label}</span>
            {variant !== 'navbar' && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
