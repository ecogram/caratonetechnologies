import PhoneMockupSlider from './PhoneMockupSlider';

export const CARATONE_SLIDES = [
  {
    id: 'features',
    label: 'Our Main Features',
    shortLabel: 'Features',
    subtitle: 'Secure Transactions, Easy Gold Savings, Instant Buy & Sell & SafeGold',
    image: '/images/caratone/slide-1-features.png',
  },
  {
    id: 'onboarding',
    label: 'Start Saving with Caratone',
    shortLabel: 'Login',
    subtitle: 'Quick phone number onboarding with +91 OTP Sign in & Signup',
    image: '/images/caratone/slide-2-onboarding.png',
  },
  {
    id: 'quick-menus',
    label: 'Quick Menus',
    shortLabel: 'Menus',
    subtitle: 'Save Daily, Weekly, Monthly, Refer & Earn, Sell Now & Auto Pay Reports',
    image: '/images/caratone/slide-3-quick-menus.png',
  },
  {
    id: 'gold-savings',
    label: 'Gold Savings',
    shortLabel: 'Buy Gold',
    subtitle: 'Instant, Daily, Weekly & Monthly savings starting from ₹10',
    image: '/images/caratone/slide-4-gold-savings.png',
  },
  {
    id: 'saving-history',
    label: 'Saving History',
    shortLabel: 'History',
    subtitle: 'Track Gold in Locker and Buy / Sell transaction history',
    image: '/images/caratone/slide-5-saving-history.png',
  },
];

export default function CaratonePhoneSlider({ variant = 'full' }) {
  return (
    <PhoneMockupSlider
      slides={CARATONE_SLIDES}
      appName="Caratone App"
      variant={variant}
      aspectClass="aspect-[968/1946]"
      bgClass="bg-[#F4F1EA]"
    />
  );
}
