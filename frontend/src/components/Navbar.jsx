import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { mobileDrawerVariants } from '../animations';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/#services' },
  { label: 'Portfolio', to: '/#portfolio' },
  { label: 'How We Work', to: '/#process' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-gray-100 backdrop-blur-md transition-all duration-300 ease-out ${
        scrolled ? 'bg-white/95 shadow-md' : 'bg-white/90 shadow-none'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-300 ease-out sm:px-6 lg:px-8 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img
            src="/logo.png"
            alt="Caratone Technologies Logo"
            className="h-9 w-auto object-contain"
          />
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-[#1A1A1A]">
              Caratone
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#E31E24]">
              Technologies
            </span>
          </div>
        </Link>

        {/* Desktop Nav with sliding red underline */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`group relative py-1 text-sm font-medium transition-colors duration-200 ${
                  active ? 'text-[#E31E24]' : 'text-[#4A4A4A] hover:text-[#E31E24]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-0.5 w-full origin-left bg-[#E31E24] transition-transform duration-300 ease-out ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/contact"
            className="btn-motion rounded-lg bg-[#E31E24] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#C4161B] hover:shadow-md"
          >
            Free Consultation
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#1A1A1A] transition-colors hover:bg-gray-100 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer with smooth slide-in/out & fade */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={mobileDrawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="border-t border-gray-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#1A1A1A] transition-colors hover:bg-[#FFF5F5] hover:text-[#E31E24]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="btn-motion mt-2 rounded-lg bg-[#E31E24] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-[#C4161B] hover:shadow-md"
              >
                Free Consultation
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
