import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { AnimatedSection } from '../animations';

export default function ClosingCTA() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Caratone Technologies, I want to discuss a new project.'
  )}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#FFF5F5] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-3xl border border-gray-200/80 bg-white/85 px-6 py-12 text-center shadow-xl backdrop-blur-xl sm:px-12">
            {/* Subtle Corner Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#E31E24]/8 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl"
            />

            <span className="relative inline-flex items-center rounded-full bg-[#E31E24]/10 px-3.5 py-1 text-xs font-semibold text-[#E31E24]">
              {COMPANY_INFO.hours}
            </span>

            <h2 className="relative mt-4 text-2xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Ready to start your project?{' '}
              <span className="text-[#E31E24]">Let&apos;s talk</span>
            </h2>

            <p className="relative mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
              Visit us at {COMPANY_INFO.location.building}, {COMPANY_INFO.location.area}, or book a
              free consultation call to get a clear roadmap and timeline.
            </p>

            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="btn-motion inline-flex items-center gap-2 rounded-lg bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#E31E24]/20 hover:bg-[#C4161B] hover:shadow-lg"
              >
                Free Consultation
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-motion inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-[#1A1A1A] shadow-xs hover:border-[#E31E24] hover:text-[#E31E24] hover:shadow-md"
              >
                <MessageCircle className="h-4 w-4 text-[#E31E24]" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
