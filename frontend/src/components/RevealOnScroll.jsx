import { AnimatedSection } from '../animations';

/**
 * Backward-compatible wrapper powered by Framer Motion's AnimatedSection
 * (fade-in + slide-up once on scroll, respecting prefers-reduced-motion).
 */
export default function RevealOnScroll({ children, className = '', delay = 0 }) {
  return (
    <AnimatedSection className={className} delay={delay / 1000}>
      {children}
    </AnimatedSection>
  );
}
