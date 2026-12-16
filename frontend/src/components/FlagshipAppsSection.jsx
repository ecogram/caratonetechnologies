import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { FEATURED_PRODUCTS } from '../data/siteData';
import CaratonePhoneSlider from './CaratonePhoneSlider';
import KosmicoPhoneSlider from './KosmicoPhoneSlider';
import { AnimatedSection, StaggerCard, StaggerGrid } from '../animations';

/**
 * Clean mobile app mockup preview tailored to each flagship product.
 */
function AppMockupPreview({ productId }) {
  const isCaratone = productId === 'app-details';

  return (
    <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gradient-to-br from-[#FFF5F5] via-white to-amber-50/60 p-3">
      <div className="transition-transform duration-300 ease-out group-hover:scale-105">
        {isCaratone ? (
          <CaratonePhoneSlider variant="compact" />
        ) : (
          <KosmicoPhoneSlider variant="compact" />
        )}
      </div>

      {/* Floating Tag */}
      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#1A1A1A] shadow-xs">
        {isCaratone ? (
          <>
            <ShieldCheck className="h-3.5 w-3.5 text-[#E31E24]" /> SafeGold Vaults
          </>
        ) : (
          <>
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> AI Tracking
          </>
        )}
      </span>
    </div>
  );
}

export default function FlagshipAppsSection() {
  return (
    <section id="portfolio" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              <Smartphone className="h-3.5 w-3.5" />
              Portfolio &amp; Products
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Our Flagship Apps
            </h2>
            <p className="mt-3 text-base text-[#4A4A4A]">
              Real production apps built, launched, and scaled on Google Play by our engineering
              team.
            </p>
          </div>
        </AnimatedSection>

        <StaggerGrid className="mt-12 grid gap-8 md:grid-cols-2">
          {FEATURED_PRODUCTS.map((product) => (
            <StaggerCard
              key={product.id}
              className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#E31E24]/50 hover:shadow-xl"
            >
              <div>
                {/* App Screenshot / Device Mockup */}
                <AppMockupPreview productId={product.id} />

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E31E24]/10 px-3 py-1 text-xs font-semibold text-[#E31E24]">
                    {product.badge}
                  </span>
                  <span className="text-xs font-medium text-gray-500">{product.subtitle}</span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-[#1A1A1A] transition-colors duration-300 group-hover:text-[#E31E24]">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                  {product.description}
                </p>

                {/* Feature Highlights */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-gray-100 bg-gray-50 px-2.5 py-1 text-xs font-medium text-[#1A1A1A]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4">
                <Link
                  to={product.link}
                  className="btn-motion inline-flex items-center gap-1.5 rounded-lg bg-[#E31E24] px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-[#C4161B] hover:shadow-md"
                >
                  {product.ctaLabel}
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </Link>

                {product.playStoreUrl && (
                  <a
                    href={product.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-motion inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-[#1A1A1A] shadow-2xs hover:border-[#E31E24] hover:text-[#E31E24] hover:shadow-sm"
                  >
                    Get it on Google Play
                    <ExternalLink className="btn-arrow h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
