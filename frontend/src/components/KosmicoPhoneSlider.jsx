import PhoneMockupSlider from './PhoneMockupSlider';

export const KOSMICO_SLIDES = [
  {
    id: 'wellness-home',
    label: 'Ayurvedic Wellness, Delivered Home',
    shortLabel: 'Home & AI',
    subtitle: 'Plate AI Scan, Smartwatch Sync, Health Diary, Care Community & Bestsellers',
    image: '/images/kosmico/slide-1-wellness-home.png',
  },
  {
    id: 'catalog',
    label: 'Handpicked Ayurvedic Essentials',
    shortLabel: 'Catalog',
    subtitle: 'Shop Sweet Monk, Ayurvedic Hair Oil, Herbals, Essential Oils & Skin Care',
    image: '/images/kosmico/slide-2-catalog.png',
  },
  {
    id: 'glucose-tracker',
    label: 'Track Your Glucose Every Day',
    shortLabel: 'GlucoRhythm',
    subtitle: 'Hardware & CGM Sync, Continuous Glucose Wave & Smart Diabetes Care',
    image: '/images/kosmico/slide-3-glucose-tracker.png',
  },
];

export default function KosmicoPhoneSlider({ variant = 'full' }) {
  return (
    <PhoneMockupSlider
      slides={KOSMICO_SLIDES}
      appName="Kosmico App"
      variant={variant}
      aspectClass="aspect-[944/2048]"
      bgClass="bg-[#0E6E36]"
    />
  );
}
