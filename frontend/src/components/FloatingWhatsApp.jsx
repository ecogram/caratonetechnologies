import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, PhoneCall } from 'lucide-react';

// Replace with your production WhatsApp number (country code + number, no '+' or spaces)
const PLACEHOLDER_WHATSAPP_NUMBER = '919795223355';

export default function FloatingWhatsApp() {
  const reduced = useReducedMotion();
  const { pathname } = useLocation();
  const isContactPage = pathname === '/contact';
  const whatsappUrl = `https://wa.me/${PLACEHOLDER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Caratone Technologies, I would like to discuss a project.'
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 20, scale: reduced ? 1 : 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: reduced ? 0 : 0.55, ease: 'easeOut' }}
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-5 sm:right-5 sm:gap-2.5"
    >
      {/* WhatsApp Floating Button (icon-only on mobile, compact pill on desktop) */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on WhatsApp"
        title="WhatsApp Us"
        whileHover={reduced ? undefined : { y: -2 }}
        whileTap={reduced ? undefined : { scale: 0.97 }}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#1FB858] hover:shadow-lg sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2"
      >
        <PhoneCall className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">WhatsApp</span>
      </motion.a>

      {/* Chat with us Floating Button (hidden when already on /contact) */}
      {!isContactPage && (
        <motion.div
          whileHover={reduced ? undefined : { y: -2 }}
          whileTap={reduced ? undefined : { scale: 0.97 }}
        >
          <Link
            to="/contact"
            aria-label="Chat with us"
            title="Chat with us"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E31E24] text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#C4161B] hover:shadow-lg sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-2"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Chat with us</span>
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}
