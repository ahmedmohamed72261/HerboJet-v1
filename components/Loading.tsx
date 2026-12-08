import { motion } from 'motion/react';
import { useAppStore } from '@/store';

interface PageLoaderProps {
  className?: string;
  label?: string;
}

export function PageLoader({ className = '', label }: PageLoaderProps) {
  const { language } = useAppStore();
  const text = label ?? (language === 'ar' ? 'جاري تحميل المحتوى...' : 'Loading content...');

  return (
    <div
      className={`flex min-h-[280px] flex-col items-center justify-center gap-5 ${className}`}
    >
      <div className="relative flex h-14 w-14 items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-secondary/20"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-secondary border-r-primary/50"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
        />
        <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
      </div>
      <motion.p
        className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        {text}
      </motion.p>
    </div>
  );
}
