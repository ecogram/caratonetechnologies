import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';
import { AnimatedSection, StaggerCard, StaggerGrid } from '../animations';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              Client Stories
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl">
              What Our Clients Say
            </h2>
            <p className="mt-3 text-base text-[#4A4A4A]">
              Founders and businesses we partner with across mobile apps, MERN portals, and
              digital growth.
            </p>
          </div>
        </AnimatedSection>

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <StaggerCard
              key={item.name}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#E31E24]/45 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1 text-amber-400"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#E31E24]/30 transition-colors duration-300 group-hover:text-[#E31E24]" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4A4A4A]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-4">
                {/* Photo Placeholder Avatar */}
                <div
                  role="img"
                  aria-label={`${item.name} avatar`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E31E24] to-[#C4161B] text-sm font-bold text-white"
                >
                  {item.initials}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1A1A1A]">{item.name}</h3>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
