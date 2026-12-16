import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useIsMobile } from './useIsMobile';
import {
  VIEWPORT_ONCE,
  getSectionVariants,
  getStaggerContainer,
  getStaggerItem,
} from './variants';

/**
 * Wraps a section block with a one-time fade-in + slide-up viewport reveal.
 */
export function AnimatedSection({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const variants = getSectionVariants({ isMobile, reduced });

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: isMobile ? 0.1 : VIEWPORT_ONCE.amount }}
      variants={{
        hidden: variants.hidden,
        visible: {
          ...variants.visible,
          transition: { ...variants.visible.transition, delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered grid container (0.1s gap between children) playing once on scroll.
 */
export function StaggerGrid({ children, className = '', stagger = 0.1 }) {
  const isMobile = useIsMobile();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: isMobile ? 0.08 : VIEWPORT_ONCE.amount }}
      variants={getStaggerContainer({ stagger })}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual card inside StaggerGrid with optional hover lift (-6px) and shadow.
 */
export function StaggerCard({ children, className = '', hoverLift = true }) {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  return (
    <motion.div
      variants={getStaggerItem({ isMobile, reduced })}
      whileHover={
        hoverLift && !reduced && !isMobile
          ? { y: -6, transition: { duration: 0.25, ease: 'easeOut' } }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Thin red scroll progress bar fixed at the top of the viewport.
 * Uses transform scaleX for zero layout shift.
 */
export function ScrollProgressBar() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] bg-[#E31E24]"
    />
  );
}

/**
 * Back-to-top button that fades in after scrolling 400px.
 */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          whileHover={reduced ? undefined : { y: -2 }}
          whileTap={reduced ? undefined : { scale: 0.95 }}
          className="fixed bottom-4 left-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-[#1A1A1A] shadow-md backdrop-blur-sm transition-colors hover:border-[#E31E24] hover:text-[#E31E24] sm:bottom-5 sm:left-5"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/**
 * Short brand logo preloader (< 1 second), shown only on the first visit per session.
 */
export function PagePreloader() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('caratone_visited');
  });

  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem('caratone_visited', '1');
    const delay = reduced ? 150 : 600;
    const timer = setTimeout(() => setShow(false), delay);
    return () => clearTimeout(timer);
  }, [show, reduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-center gap-3"
          >
            <img
              src="/logo.png"
              alt="Caratone Technologies"
              className="h-14 w-auto object-contain"
            />
            <div className="h-1 w-24 overflow-hidden rounded-full bg-gray-100">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full w-full bg-[#E31E24]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
