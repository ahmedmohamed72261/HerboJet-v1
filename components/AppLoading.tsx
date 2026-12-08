import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/store';

interface AppLoadingProps {
  show: boolean;
}

export default function AppLoading({ show }: AppLoadingProps) {
  const { language } = useAppStore();
  const label = language === 'ar' ? 'جاري التحميل...' : 'Cultivating Pure Botanicals...';

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background/90 backdrop-blur-2xl overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          aria-live="polite"
          aria-busy="true"
        >
          {/* Subtle Ambient Glows */}
          <div className="pointer-events-none absolute -top-24 left-1/3 w-96 h-96 rounded-full bg-secondary/15 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 w-96 h-96 rounded-full bg-primary/15 blur-[120px]" />

          <motion.div
            className="glass-panel relative flex flex-col items-center rounded-[2rem] px-10 py-10 sm:px-14 sm:py-12 mx-4"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Orbital Botanical Crest */}
            <div className="relative mb-7 flex h-20 w-20 items-center justify-center">
              <motion.span
                className="absolute inset-0 rounded-full border border-dashed border-secondary/45"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.span
                className="absolute inset-1.5 rounded-full border-2 border-transparent border-t-secondary border-r-primary/40"
                animate={{ rotate: -360 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary border border-secondary/25 shadow-sm"
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
                </svg>
              </motion.div>
            </div>

            {/* Brand Wordmark */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-on-background tracking-tight">
                  HerboJet
                </span>
                <motion.span
                  className="w-2 h-2 rounded-full bg-secondary inline-block"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
              <span className="mt-1 font-label-sm text-[10px] font-bold uppercase tracking-[0.26em] text-secondary">
                Botanicals Egypt
              </span>
            </div>

            {/* Shimmer Progress Track */}
            <div className="w-56 sm:w-64 h-1 bg-surface-container-highest/80 rounded-full overflow-hidden relative">
              <motion.div
                className="absolute top-0 bottom-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-primary via-secondary to-primary"
                animate={{ x: ['-110%', '220%'] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: [0.45, 0, 0.55, 1],
                }}
              />
            </div>

            <p className="mt-5 font-label-md text-[11px] text-on-surface-variant uppercase tracking-[0.22em] font-semibold">
              {label}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
