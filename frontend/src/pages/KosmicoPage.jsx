import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShoppingBag,
  Sparkles,
  Users,
  Watch,
} from 'lucide-react';
import ClosingCTA from '../components/ClosingCTA';
import KosmicoPhoneSlider from '../components/KosmicoPhoneSlider';
import { AnimatedSection, StaggerCard, StaggerGrid } from '../animations';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.kosmico.wellness';

const KOSMICO_FEATURES = [
  {
    icon: ShoppingBag,
    title: 'Ayurvedic Wellness Catalog',
    desc: 'Browse and shop Sweet Monk sweeteners, Ayurvedic hair oils, herbals, essential oils, and skincare with live order tracking.',
  },
  {
    icon: Sparkles,
    title: 'Plate AI Meal Scan',
    desc: 'Snap a photo of any meal to analyze carbohydrates and glycemic index (GI) instantly with AI vision.',
  },
  {
    icon: Activity,
    title: 'GlucoRhythm & Continuous Wave',
    desc: 'Track daily glucose levels, target ranges (70–180 mg/dL ADA standard), and Dawn/Day/Dusk/Night trends.',
  },
  {
    icon: Watch,
    title: 'Hardware & Smartwatch Sync',
    desc: 'Live BLE biometrics and CGM hardware pairing for real-time glucose, blood pressure, and activity tracking.',
  },
  {
    icon: CheckCircle2,
    title: 'Health Diary & Reports',
    desc: 'Log daily glucose, water intake, and organize clinical health reports in one secure place.',
  },
  {
    icon: Users,
    title: 'Care Community & SOS',
    desc: 'Connect with peers, swap recipes, and access Doctor SOS & Care Network support anytime.',
  },
];

export default function KosmicoPage() {
  return (
    <div className="bg-white">
      {/* Hero with Interactive 3-Screen Mobile Slider */}
      <section className="border-b border-gray-100 bg-gradient-to-b from-[#FFF7F7] to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left Details */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E31E24]/10 px-3.5 py-1 text-xs font-semibold text-[#E31E24]">
                    <Layers className="h-3.5 w-3.5 text-[#F59E0B]" />
                    Live on Google Play • Health &amp; Wellness
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    AI Vision &amp; CGM Sync
                  </span>
                </div>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-5xl">
                  Kosmico: <span className="text-[#E31E24]">Health &amp; Wellness</span>
                </h1>
                <p className="mt-2 text-base font-semibold text-[#E31E24]">
                  Ancient Wisdom for Modern Living • Kosmico Wellness Private Limited
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A4A4A] sm:text-lg">
                  Kosmico brings together Ayurvedic personal care shopping and smart daily wellness
                  tracking in one clean Android application — featuring Plate AI Scan, GlucoRhythm
                  glucose waves, smartwatch BLE sync, Sweet Monk sweeteners, and Care Community.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-lg">
                  <div className="rounded-xl border border-gray-200 bg-white p-3 text-center">
                    <p className="text-lg font-extrabold text-[#E31E24]">AI Scan</p>
                    <p className="text-xs font-medium text-[#4A4A4A]">Carbs &amp; GI</p>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-3 text-center">
                    <p className="text-lg font-extrabold text-[#1A1A1A]">BLE Sync</p>
                    <p className="text-xs font-medium text-[#4A4A4A]">CGM &amp; Watch</p>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-3 text-center">
                    <p className="text-lg font-extrabold text-[#1A1A1A]">100%</p>
                    <p className="text-xs font-medium text-[#4A4A4A]">Ayurvedic Care</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-motion inline-flex items-center gap-2 rounded-lg bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#C4161B] hover:shadow-md"
                  >
                    Get it on Google Play
                    <ExternalLink className="btn-arrow h-4 w-4" />
                  </a>
                  <Link
                    to="/contact?service=App%20Development"
                    className="btn-motion inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-[#1A1A1A] shadow-xs hover:border-[#E31E24] hover:text-[#E31E24] hover:shadow-md"
                  >
                    Build a Similar App
                    <ArrowRight className="btn-arrow h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right Interactive Phone Slider */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                  <KosmicoPhoneSlider variant="full" />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Feature Breakdown */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
                Inside the App
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#1A1A1A] sm:text-4xl">
                Shop, Track &amp; Care in One App
              </h2>
              <p className="mt-3 text-sm text-[#4A4A4A] sm:text-base">
                Swipe through the Kosmico mobile preview above or explore the core health and
                wellness modules.
              </p>
            </div>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {KOSMICO_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerCard
                  key={item.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-[#E31E24]/50 hover:shadow-xl"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E31E24]/10 text-[#E31E24] transition-colors duration-300 group-hover:bg-[#E31E24] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 flex items-center gap-2 text-lg font-bold text-[#1A1A1A]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E31E24]" />
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">{item.desc}</p>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <ClosingCTA />
    </div>
  );
}
