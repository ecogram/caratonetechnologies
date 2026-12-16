import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  ExternalLink,
  Headphones,
  History,
  Lock,
  ShieldCheck,
  Smartphone,
  Wallet,
  Zap,
} from 'lucide-react';
import CaratonePhoneSlider from '../components/CaratonePhoneSlider';
import ClosingCTA from '../components/ClosingCTA';
import { AnimatedSection, StaggerCard, StaggerGrid } from '../animations';

const CARATONE_FEATURES = [
  {
    icon: Lock,
    title: 'Secure Transactions',
    desc: 'Bank-grade encrypted payments and OTP-verified onboarding for every gold purchase and sale.',
  },
  {
    icon: Coins,
    title: 'Easy Gold Savings',
    desc: 'Start saving in 24K 99.9% pure digital gold from ₹10 with Instant, Daily, Weekly, or Monthly plans.',
  },
  {
    icon: Zap,
    title: 'Instant Buy & Sell',
    desc: 'Live market-linked gold rates with instant buy and sell execution directly inside the app.',
  },
  {
    icon: Wallet,
    title: 'Flexible Withdrawals',
    desc: 'Withdraw directly to your linked bank account or redeem physical gold coins/bars anytime.',
  },
  {
    icon: History,
    title: 'Locker & Saving History',
    desc: 'Real-time locker balance tracking in grams with transparent Buy & Sell transaction logs.',
  },
  {
    icon: Headphones,
    title: 'SafeGold Vaults & Support',
    desc: '100% insured storage in SafeGold partner vaults backed by responsive customer support.',
  },
];

export default function AppDetailsPage() {
  return (
    <div className="bg-white">
      {/* Hero with Interactive 5-Screen Mobile Slider */}
      <section className="border-b border-gray-100 bg-gradient-to-b from-[#FFF7F7] to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left Details */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E31E24]/10 px-3.5 py-1 text-xs font-semibold text-[#E31E24]">
                    <Smartphone className="h-3.5 w-3.5" />
                    Live on Google Play
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    In Partnership with SafeGold
                  </span>
                </div>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-5xl">
                  Caratone — <span className="text-[#E31E24]">24K Digital Gold</span>
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A4A4A] sm:text-lg">
                  Built by Caratone Technologies Private Limited, Caratone makes 24K 99.9% pure
                  digital gold savings effortless — with instant buy &amp; sell, automated
                  daily/weekly/monthly plans, and insured SafeGold vault storage.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 sm:max-w-lg">
                  <div className="rounded-xl border border-gray-200 bg-white p-3 text-center">
                    <p className="text-lg font-extrabold text-[#E31E24]">24K</p>
                    <p className="text-xs font-medium text-[#4A4A4A]">99.9% Pure Gold</p>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-3 text-center">
                    <p className="text-lg font-extrabold text-[#1A1A1A]">₹10+</p>
                    <p className="text-xs font-medium text-[#4A4A4A]">Start Saving</p>
                  </div>
                  <div className="rounded-xl border border-gray-200 bg-white p-3 text-center">
                    <p className="text-lg font-extrabold text-[#1A1A1A]">3.6★</p>
                    <p className="text-xs font-medium text-[#4A4A4A]">Google Play</p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.caratone.app"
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
                  <CaratonePhoneSlider variant="full" />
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
                Everything Users Need for Digital Gold
              </h2>
              <p className="mt-3 text-sm text-[#4A4A4A] sm:text-base">
                Swipe through the mobile preview above or explore the core modules powering
                Caratone.
              </p>
            </div>
          </AnimatedSection>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CARATONE_FEATURES.map((item) => {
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
