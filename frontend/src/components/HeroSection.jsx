import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe,
  Headphones,
  Layers,
  Lock,
  Smartphone,
} from 'lucide-react';
import { getStaggerContainer, getStaggerItem, useIsMobile } from '../animations';

const HERO_STATS = [
  { value: 'Full-Stack & Mobile', icon: Layers },
  { value: 'Dedicated Support', icon: Headphones },
];

const VIEW_MODES = [
  { id: 'web', label: 'Web', sublabel: 'Platform', icon: Globe },
  { id: 'app', label: 'App', sublabel: 'iOS & Android', icon: Smartphone },
];

export default function HeroSection() {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const [activeView, setActiveView] = useState('web');
  const containerVariants = getStaggerContainer({ stagger: 0.1, delayChildren: 0.05 });
  const itemVariants = getStaggerItem({ isMobile, reduced });

  return (
    <section className="relative overflow-hidden border-b border-gray-100 bg-gradient-to-b from-[#FFF9F9] via-white to-white">
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#E31E24]/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-16 h-64 w-64 rounded-full bg-amber-400/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:min-h-[500px] lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Staggered entrance on load */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:col-span-6 lg:text-left"
          >
            <motion.h1
              variants={itemVariants}
              className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#1A1A1A] sm:text-5xl lg:text-[3.25rem]"
            >
              IT Solutions Built to <br className="hidden sm:inline" />
              <span className="text-[#E31E24]">Scale Your Business</span>
            </motion.h1>

            <motion.div variants={itemVariants}>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#2E2E2E] sm:text-lg lg:mx-0">
                We build full-stack web platforms, mobile apps, and SEO-driven digital
                solutions for growing businesses.
              </p>
              <p className="mt-2 text-sm font-semibold text-[#1A1A1A] sm:text-base">
                From idea to launch in weeks, not months.
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start"
            >
              <Link
                to="/contact"
                className="btn-motion inline-flex items-center gap-2 rounded-lg bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#E31E24]/20 hover:bg-[#C4161B] hover:shadow-lg"
              >
                Start Your Project
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
              <Link
                to="/#services"
                className="btn-motion inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-[#1A1A1A] shadow-xs hover:border-[#E31E24] hover:text-[#E31E24] hover:shadow-md"
              >
                See What We Do
              </Link>
            </motion.div>

            {/* Readable Stats Row */}
            <motion.div
              variants={itemVariants}
              className="mx-auto mt-8 grid max-w-md grid-cols-1 gap-3 sm:grid-cols-2 lg:mx-0"
            >
              {HERO_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.value}
                    className="flex items-center justify-center gap-2.5 rounded-xl border border-gray-200/80 bg-white/80 px-3.5 py-2.5 shadow-xs backdrop-blur-md sm:justify-start"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E31E24]/10 text-[#E31E24]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold text-[#1A1A1A] sm:text-sm">
                      {stat.value}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Column: MacBook Mockup with Web & App Side Buttons */}
          <motion.div
            initial={{ opacity: 0, y: reduced ? 0 : isMobile ? 14 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <motion.div
              animate={reduced || isMobile ? undefined : { y: [0, -5, 0] }}
              transition={
                reduced || isMobile
                  ? undefined
                  : { duration: 4.5, ease: 'easeInOut', repeat: Infinity }
              }
              className="relative mx-auto flex max-w-xl flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-3"
            >
              {/* MacBook Mockup */}
              <div className="w-full min-w-0 flex-1">
                {/* MacBook Lid / Screen Bezel */}
                <div className="px-1.5 sm:px-2">
                  <div className="relative rounded-t-2xl border-[5px] border-[#1A1D24] bg-[#1A1D24] shadow-2xl sm:border-[6px]">
                    {/* Top Webcam Notch */}
                    <div className="mx-auto mb-1.5 flex h-2.5 w-16 items-center justify-center rounded-b-md bg-[#0F1115]">
                      <span className="h-1.5 w-1.5 rounded-full bg-gray-700 ring-1 ring-gray-600/50" />
                    </div>

                    {/* MacBook Display Viewport */}
                    <div className="min-h-[250px] overflow-hidden rounded-lg bg-white sm:h-[280px]">
                      <AnimatePresence mode="wait">
                        {activeView === 'web' ? (
                          <motion.div
                            key="web-view"
                            initial={reduced ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduced ? undefined : { opacity: 0, y: -8 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                            className="flex h-full min-h-[250px] flex-col bg-[#F9FAFB] sm:min-h-0"
                          >
                            {/* Browser Chrome */}
                            <div className="flex items-center justify-between gap-2 border-b border-gray-200 bg-white px-2.5 py-2 sm:px-3">
                              <div className="flex shrink-0 items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-[#E31E24]" />
                                <span className="h-2 w-2 rounded-full bg-amber-400" />
                                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                              </div>
                              <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 text-[10px] font-medium text-gray-500 sm:px-2.5">
                                <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-600" />
                                <span className="truncate">caratone.app/dashboard</span>
                              </div>
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Live
                              </span>
                            </div>

                            {/* Web App Content */}
                            <div className="flex flex-1 flex-col justify-between gap-2.5 p-3 sm:p-3.5">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E31E24]">
                                  Web Platform
                                </p>
                                <h3 className="text-sm font-extrabold text-[#1A1A1A]">
                                  Full-Stack Web App
                                </h3>
                              </div>
                              <span className="inline-flex items-center gap-1 rounded-lg bg-[#E31E24]/10 px-2 py-1 text-[10px] font-bold text-[#E31E24]">
                                <CheckCircle2 className="h-3 w-3" />
                                UI Ready
                              </span>
                            </div>

                            {/* Mini Web Metrics */}
                            <div className="grid grid-cols-3 gap-2">
                              <div className="rounded-lg border border-gray-200/80 bg-white p-2 shadow-2xs">
                                <p className="text-[9px] font-medium text-gray-500">Frontend</p>
                                <p className="mt-0.5 text-xs font-bold text-[#1A1A1A]">Fast UI</p>
                              </div>
                              <div className="rounded-lg border border-gray-200/80 bg-white p-2 shadow-2xs">
                                <p className="text-[9px] font-medium text-gray-500">Backend</p>
                                <p className="mt-0.5 text-xs font-bold text-[#1A1A1A]">API + DB</p>
                              </div>
                              <div className="rounded-lg border border-gray-200/80 bg-white p-2 shadow-2xs">
                                <p className="text-[9px] font-medium text-gray-500">SEO</p>
                                <p className="mt-0.5 text-xs font-bold text-emerald-600">99 Score</p>
                              </div>
                            </div>

                            {/* Mini Activity Card */}
                            <div className="flex items-center justify-between rounded-xl border border-gray-200/80 bg-white p-2.5 shadow-2xs">
                              <div className="flex items-center gap-2.5">
                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#E31E24]/10 text-[#E31E24]">
                                  <Code2 className="h-3.5 w-3.5" />
                                </span>
                                <div>
                                  <p className="text-[11px] font-bold text-[#1A1A1A]">
                                    Production Deployed
                                  </p>
                                  <p className="text-[10px] text-gray-500">
                                    Auth, Cloud &amp; Analytics active
                                  </p>
                                </div>
                              </div>
                              <span className="rounded-md bg-[#E31E24] px-2.5 py-1 text-[10px] font-bold text-white">
                                Open
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="app-view"
                          initial={reduced ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduced ? undefined : { opacity: 0, y: -8 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="flex h-full min-h-[250px] flex-col bg-gradient-to-br from-[#14161D] via-[#1B1F2A] to-[#111318] p-3 text-white sm:min-h-0 sm:p-3.5"
                        >
                          {/* Mobile Studio Header inside MacBook */}
                          <div className="flex items-center justify-between border-b border-white/10 pb-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white">
                              <Smartphone className="h-3.5 w-3.5 text-[#E31E24]" />
                              Mobile App Preview
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              Play Store &amp; iOS
                            </span>
                          </div>

                          {/* Phone Mockup + App Specs inside MacBook Screen */}
                          <div className="mt-3 grid flex-1 grid-cols-12 items-center gap-2 sm:gap-3">
                            {/* Mini Phone Frame */}
                            <div className="col-span-6 mx-auto w-full max-w-[148px] rounded-2xl border-2 border-gray-600 bg-white p-2 text-[#1A1A1A] shadow-xl">
                              <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-gray-200" />
                              <div className="rounded-xl bg-gradient-to-br from-[#FFF4F4] to-white p-2 ring-1 ring-gray-100">
                                <div className="flex items-center justify-between">
                                  <span className="text-[9px] font-bold text-[#E31E24]">
                                    Play Store
                                  </span>
                                  <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-700">
                                    Live
                                  </span>
                                </div>
                                <p className="mt-1 text-xs font-extrabold text-[#1A1A1A]">
                                  Android &amp; iOS
                                </p>
                                <p className="mt-0.5 text-[9px] text-gray-500">
                                  Native Performance
                                </p>
                                <div className="mt-2.5 space-y-1.5">
                                  <div className="h-1.5 w-full rounded-full bg-gray-100">
                                    <div className="h-1.5 w-4/5 rounded-full bg-[#E31E24]" />
                                  </div>
                                  <div className="flex items-center justify-between pt-1">
                                    <span className="text-[9px] font-semibold text-gray-500">
                                      v2.4.0
                                    </span>
                                    <span className="rounded bg-[#E31E24] px-2 py-0.5 text-[8px] font-bold text-white">
                                      Open
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* App Feature Highlights */}
                            <div className="col-span-6 space-y-2">
                              <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                                <p className="text-[9px] font-semibold text-gray-400">Platform</p>
                                <p className="text-[11px] font-bold text-white">
                                  Android &amp; iOS
                                </p>
                              </div>
                              <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                                <p className="text-[9px] font-semibold text-gray-400">Sync</p>
                                <p className="text-[11px] font-bold text-white">
                                  Real-time API
                                </p>
                              </div>
                              <div className="rounded-lg border border-white/10 bg-white/5 p-2">
                                <p className="text-[9px] font-semibold text-gray-400">Release</p>
                                <p className="text-[11px] font-bold text-emerald-400">
                                  Store Ready
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                </div>

                {/* MacBook Aluminum Base / Hinge */}
                <div className="relative mx-auto h-3.5 w-full rounded-b-xl bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400 shadow-lg">
                  <div className="mx-auto h-1.5 w-16 rounded-b-md bg-gray-400/90" />
                </div>
              </div>

              {/* Side Switcher Buttons (Web / App) */}
              <div
                role="group"
                aria-label="Switch MacBook preview between Web and App"
                className="grid w-full max-w-xs shrink-0 grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-col"
              >
                {VIEW_MODES.map((mode) => {
                  const Icon = mode.icon;
                  const isActive = activeView === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveView(mode.id)}
                      aria-pressed={isActive}
                      className={`group flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#E31E24] bg-[#E31E24] text-white shadow-md shadow-[#E31E24]/25'
                          : 'border-gray-200 bg-white text-[#1A1A1A] shadow-xs hover:border-[#E31E24]/50 hover:bg-[#FFF9F9]'
                      }`}
                    >
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-[#E31E24]/10 text-[#E31E24] group-hover:bg-[#E31E24]/15'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="leading-tight">
                        <p className="text-xs font-bold">{mode.label}</p>
                        <p
                          className={`text-[10px] ${
                            isActive ? 'text-white/85' : 'text-gray-500'
                          }`}
                        >
                          {mode.sublabel}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
