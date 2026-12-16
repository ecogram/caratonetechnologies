import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Globe,
  Handshake,
  Megaphone,
  Search,
  Server,
  Smartphone,
  Sparkles,
  Target,
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/siteData';
import { AnimatedSection } from '../animations';

const ICON_MAP = {
  Smartphone,
  Globe,
  Megaphone,
  Handshake,
  Server,
  Compass,
  Search,
};

export default function ServicesSection() {
  const reduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(SERVICES[0]?.id ?? null);

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const activeService =
    filteredServices.find((service) => service.id === selectedId) || filteredServices[0];

  const activeIndex = filteredServices.findIndex((s) => s.id === activeService?.id);
  const ActiveIcon = activeService ? ICON_MAP[activeService.icon] || Globe : Globe;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextList =
      category === 'All'
        ? SERVICES
        : SERVICES.filter((service) => service.category === category);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section id="services" className="scroll-mt-20 bg-[#FAFAFA] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              What We Do
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Complete IT &amp; Digital Growth Services
            </h2>
            <p className="mt-3 text-base text-[#4A4A4A]">
              Select any service below to explore deliverables, timeline, and how we help your
              business scale.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {SERVICE_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? SERVICES.length
                  : SERVICES.filter((s) => s.category === category).length;
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`btn-motion inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-[#E31E24] text-white shadow-sm shadow-[#E31E24]/25'
                      : 'border border-gray-200 bg-white text-[#4A4A4A] hover:border-[#E31E24]/40 hover:text-[#1A1A1A]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Split Interactive Showcase */}
        {activeService && (
          <div className="mt-10 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Selector List (Horizontal chips on mobile, vertical list on lg+) */}
            <div
              role="tablist"
              aria-label="Services list"
              className="flex gap-2.5 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0"
            >
              {filteredServices.map((service, index) => {
                const Icon = ICON_MAP[service.icon] || Globe;
                const isSelected = service.id === activeService.id;
                const serviceNumber = String(index + 1).padStart(2, '0');

                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(service.id)}
                    className={`group flex shrink-0 cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-200 lg:w-full lg:px-4 lg:py-3.5 ${
                      isSelected
                        ? 'border-[#E31E24] bg-white shadow-md shadow-[#E31E24]/10 ring-1 ring-[#E31E24]/20'
                        : 'border-gray-200/80 bg-white/80 hover:border-[#E31E24]/40 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isSelected
                            ? 'bg-[#E31E24] text-white shadow-sm shadow-[#E31E24]/25'
                            : 'bg-[#FFF5F5] text-[#E31E24] group-hover:bg-[#E31E24]/15'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="hidden font-mono text-[11px] font-bold text-gray-400 lg:inline">
                            {serviceNumber}
                          </span>
                          <p
                            className={`text-sm font-bold whitespace-nowrap lg:text-[15px] ${
                              isSelected ? 'text-[#E31E24]' : 'text-[#1A1A1A]'
                            }`}
                          >
                            {service.title}
                          </p>
                        </div>
                        <p className="hidden text-xs text-gray-500 lg:block">
                          {service.category}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      className={`hidden h-4 w-4 shrink-0 transition-transform duration-200 lg:block ${
                        isSelected
                          ? 'translate-x-0.5 text-[#E31E24]'
                          : 'text-gray-300 group-hover:translate-x-0.5 group-hover:text-[#E31E24]/70'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Service Details Panel */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="relative overflow-hidden rounded-3xl border border-gray-200/90 bg-white p-6 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.08)] sm:p-8"
                >
                  {/* Top Accent Line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E31E24] via-[#FF4D4F] to-amber-500"
                  />

                  {/* Panel Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E31E24]/10 text-[#E31E24]">
                        <ActiveIcon className="h-6 w-6" />
                      </span>
                      <div>
                        <span className="inline-flex items-center rounded-full bg-[#FFF5F5] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#E31E24]">
                          {activeService.category}
                        </span>
                        <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-3xl">
                          {activeService.title}
                        </h3>
                      </div>
                    </div>

                    <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 font-mono text-xs font-bold text-gray-500">
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredServices.length).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
                    {activeService.description}
                  </p>

                  {/* Timeline & Ideal For */}
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-[#FAFAFA] p-4">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#E31E24] shadow-2xs">
                        <Clock className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                          Typical Timeline
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#1A1A1A]">
                          {activeService.timeline}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-2xl border border-gray-100 bg-[#FAFAFA] p-4">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#E31E24] shadow-2xs">
                        <Target className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                          Ideal For
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#1A1A1A]">
                          {activeService.bestFor}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="mt-6 border-t border-gray-100 pt-6">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#E31E24]" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
                        What&apos;s Included
                      </h4>
                    </div>
                    <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-gray-100 bg-gray-50/60 px-3.5 py-2.5 text-xs font-medium text-[#1A1A1A] sm:text-sm"
                        >
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E31E24]/10 text-[#E31E24]">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Footer */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
                    <p className="text-xs font-medium text-gray-500">
                      Need a custom scope for <span className="font-semibold text-[#1A1A1A]">{activeService.title}</span>?
                    </p>
                    <Link
                      to={`/contact?service=${encodeURIComponent(activeService.title)}`}
                      className="btn-motion inline-flex items-center gap-2 rounded-xl bg-[#E31E24] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#E31E24]/20 hover:bg-[#C4161B] hover:shadow-lg"
                    >
                      Enquire Now
                      <ArrowUpRight className="btn-arrow h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
