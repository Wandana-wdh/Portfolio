import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useScrolled } from '@/hooks/useScrolled';

/**
 * Floating "Back to top" button. Appears after the visitor has scrolled down a
 * screen or so. Scrolling is smooth unless the visitor prefers reduced motion
 * (the html element's scroll-behavior handles that), and focus moves back to
 * the top of the page for keyboard and screen-reader users.
 */
export function BackToTop() {
  const show = useScrolled(600);

  const toTop = () => {
    window.scrollTo({ top: 0 });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 bottom-4 z-40 inline-flex size-12 items-center justify-center rounded-full border border-line-strong bg-surface/90 text-fg shadow-card-hover backdrop-blur-md transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-6 sm:bottom-6 print:hidden"
        >
          <ArrowUp className="size-5" aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
