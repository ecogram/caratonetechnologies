import { BadgeCheck, Clock, Headphones, Users } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/siteData';
import { AnimatedSection, StaggerCard, StaggerGrid } from '../animations';

const ICON_MAP = {
  Users,
  Clock,
  BadgeCheck,
  Headphones,
};

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="border-y border-gray-100 bg-[#FFF9F9] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              Why Caratone Technologies
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Why Businesses Choose Us
            </h2>
            <p className="mt-3 text-base text-[#4A4A4A]">
              Reliable execution, clear communication, and long-term technical ownership from
              day one.
            </p>
          </div>
        </AnimatedSection>

        <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = ICON_MAP[item.icon] || BadgeCheck;
            return (
              <StaggerCard
                key={item.title}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#E31E24]/50 hover:shadow-xl"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E31E24]/10 text-[#E31E24] transition-colors duration-300 group-hover:bg-[#E31E24] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#1A1A1A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                  {item.description}
                </p>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
