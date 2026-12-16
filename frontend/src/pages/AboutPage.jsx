import { Link } from 'react-router-dom';
import { Award, Building2, MapPin, ShieldCheck, Target, Users, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import ClosingCTA from '../components/ClosingCTA';
import { AnimatedSection, StaggerCard, StaggerGrid } from '../animations';

const VALUES = [
  {
    icon: Target,
    title: 'Outcome-Focused Engineering',
    description:
      'Every app, website, and marketing campaign is designed around measurable business growth.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliable & Transparent',
    description:
      'Clear timelines, honest technical consultancy, and long-term post-launch support.',
  },
  {
    icon: Award,
    title: 'Modern Tech Stack',
    description:
      'Built with scalable MERN architecture, mobile-first UI, and SEO best practices from day one.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="border-b border-gray-100 bg-gradient-to-b from-[#FFF7F7] to-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              About Us
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-5xl">
              Engineering Digital Growth for Modern Businesses
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4A4A4A] sm:text-lg">
              {COMPANY_INFO.name} is an IT and digital services company helping startups, SMEs, and
              enterprises build standout apps, scalable web platforms, and high-converting digital
              campaigns.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Office Location (NX-One) */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#E31E24]/40 hover:shadow-lg">
                <h2 className="text-2xl font-bold text-[#1A1A1A]">Who We Are &amp; Our Mission</h2>
                <p className="mt-4 leading-relaxed text-[#4A4A4A]">
                  From custom mobile applications and web portals to full-funnel digital marketing
                  and SEO, we combine engineering precision with practical business strategy.
                </p>
                <p className="mt-4 leading-relaxed text-[#4A4A4A]">
                  Whether you are launching your first product or scaling an established brand
                  across India, our goal is simple: deliver clean, dependable technology that turns
                  visitors into customers.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E31E24]/20 bg-[#FFF7F7] p-8 transition-all duration-300 hover:border-[#E31E24]/50 hover:shadow-lg">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#E31E24] shadow-sm">
                  <MapPin className="h-4 w-4" />
                  Our Office Location
                </div>
                <h2 className="mt-4 text-2xl font-bold text-[#1A1A1A]">
                  {COMPANY_INFO.location.building}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#E31E24]">
                  {COMPANY_INFO.location.area}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A]">
                  {COMPANY_INFO.location.full}
                </p>
                <div className="mt-6 flex items-center gap-3 text-sm text-[#1A1A1A]">
                  <Building2 className="h-5 w-5 text-[#E31E24]" />
                  <span>Serving clients across Noida NCR &amp; pan-India</span>
                </div>
                <Link
                  to="/contact"
                  className="btn-motion mt-6 inline-flex items-center gap-2 rounded-lg bg-[#E31E24] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#C4161B] hover:shadow-md"
                >
                  Schedule a Visit
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-t border-gray-100 bg-[#FAFAFA] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-center text-2xl font-bold text-[#1A1A1A] sm:text-3xl">
              Why Choose Caratone Technologies
            </h2>
          </AnimatedSection>
          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerCard
                  key={item.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#E31E24]/50 hover:shadow-xl"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E31E24]/10 text-[#E31E24] transition-colors duration-300 group-hover:bg-[#E31E24] group-hover:text-white">
                    <Icon className="h-5 w-5" />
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

      {/* Leadership / Team Section */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E31E24]/10 text-[#E31E24]">
              <Users className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-[#1A1A1A] sm:text-3xl">Leadership</h2>
            <div className="mx-auto mt-8 max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E31E24]/40 hover:shadow-lg">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E31E24] text-2xl font-bold text-white">
                A
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#1A1A1A]">Surya Kant</h3>
              <p className="text-sm font-semibold text-[#E31E24]">
                Founder, Caratone Technologies
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A]">
                Leading product vision, client partnerships, and technology strategy at Caratone
                Technologies from NX-One, Noida Extension.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <ClosingCTA />
    </div>
  );
}
