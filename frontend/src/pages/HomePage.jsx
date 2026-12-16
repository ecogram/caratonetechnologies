import HeroSection from '../components/HeroSection';
import TrustSection from '../components/TrustSection';
import FlagshipAppsSection from '../components/FlagshipAppsSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import ProcessSection from '../components/ProcessSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import ClosingCTA from '../components/ClosingCTA';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <FlagshipAppsSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <ClosingCTA />
    </>
  );
}
