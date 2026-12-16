import { CheckCircle2, Code2, Cpu, LayoutTemplate, Rocket, SearchCheck } from 'lucide-react';
import { PROCESS_STEPS, TECH_STACK } from '../data/siteData';
import { AnimatedSection, StaggerCard, StaggerGrid } from '../animations';

const STEP_ICONS = [SearchCheck, LayoutTemplate, Code2, Rocket];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative scroll-mt-20 overflow-hidden border-y border-gray-100 bg-gradient-to-b from-[#FAFAFA] via-[#FFF8F8]/60 to-white py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full bg-[#E31E24]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#F59E0B]/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              How We Work
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl">
              From Idea to Live Product in 4 Clear Steps
            </h2>
            <p className="mt-3 text-base text-[#4A4A4A]">
              No guesswork or hidden delays — a structured, transparent workflow from day one to
              launch and growth.
            </p>
          </div>
        </AnimatedSection>

        {/* 4-Step Process Grid */}
        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, index) => {
            const Icon = STEP_ICONS[index] || Rocket;
            return (
              <StaggerCard
                key={item.step}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/80 bg-white/75 p-6 shadow-[0_8px_28px_rgba(26,26,26,0.05)] ring-1 ring-gray-900/5 backdrop-blur-lg transition-all duration-300 hover:border-[#E31E24]/45 hover:bg-white/95 hover:shadow-[0_14px_34px_rgba(227,30,36,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E31E24]/10 text-[#E31E24] transition-colors duration-300 group-hover:bg-[#E31E24] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-gray-200">{item.step}</span>
                  </div>

                  <span className="mt-4 inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                    {item.duration}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#1A1A1A]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs font-semibold text-[#1A1A1A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E31E24]" />
                  <span>{item.output}</span>
                </div>
              </StaggerCard>
            );
          })}
        </StaggerGrid>

        {/* Tech Stack & Tools Strip */}
        <AnimatedSection delay={0.1}>
          <div className="mt-12 rounded-2xl border border-white/80 bg-white/75 p-6 shadow-[0_8px_28px_rgba(26,26,26,0.05)] ring-1 ring-gray-900/5 backdrop-blur-lg sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A1A] text-white">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1A1A1A]">
                    Modern Technologies &amp; Growth Stack
                  </h3>
                  <p className="text-xs text-[#4A4A4A]">
                    Proven tools we use to engineer fast, secure, and scalable solutions
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {TECH_STACK.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl border border-gray-200/70 bg-white/75 px-3 py-2.5 text-center backdrop-blur-sm transition-colors duration-300 hover:border-[#E31E24]/40 hover:bg-[#FFF7F7]"
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#E31E24]">
                    {tech.group}
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-[#1A1A1A]">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
