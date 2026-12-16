export const COMPANY_INFO = {
  name: 'Caratone Technologies',
  shortName: 'Caratone',
  domain: 'caratonetechnologies.com',
  tagline: 'Building Scalable Apps, Digital Platforms & Growth Engines.',
  description:
    'Caratone Technologies is an IT and digital services company based at NX-One, Noida Extension, delivering mobile apps, web engineering, digital marketing, and technical consultancy.',
  email: 'support@caratonetechnologies.com',
  phone: '+91 97952 23355',
  whatsappNumber: '919795223355',
  hours: 'Mon - Sat: 11:00 AM - 7:00 PM',
  location: {
    building: '423 A, 4th Floor, Tower 3, NX One Tower',
    area: 'Greater Noida (West), UP - 201306',
    city: 'Uttar Pradesh, India',
    full: '423 A, 4th Floor, Tower 3, NX One Tower, Greater Noida (West), UP - 201306',
  },
};

export const SERVICE_CATEGORIES = ['All', 'Engineering & IT', 'Marketing & SEO'];

export const SERVICES = [
  {
    id: 'app-development',
    title: 'App Development',
    category: 'Engineering & IT',
    icon: 'Smartphone',
    timeline: '4–8 Weeks',
    bestFor: 'Startups, D2C Brands & Service Businesses',
    description:
      'Native and cross-platform Android & iOS applications built for speed, reliability, and seamless user experience.',
    deliverables: [
      'Android & iOS UI/UX + Mobile App',
      'Secure Backend APIs & Cloud Sync',
      'Play Store & App Store Deployment',
      'Post-Launch Updates & Crash Monitoring',
    ],
  },
  {
    id: 'web-services',
    title: 'Web Services',
    category: 'Engineering & IT',
    icon: 'Globe',
    timeline: '2–6 Weeks',
    bestFor: 'Businesses, Portals & E-Commerce',
    description:
      'High-converting business websites, custom MERN web portals, and scalable e-commerce solutions.',
    deliverables: [
      'Responsive React & MERN Architecture',
      'Admin Dashboards & Custom Workflows',
      'Fast Loading, SSL & Core Web Vitals',
      'Lead Capture & CRM/WhatsApp Integration',
    ],
  },
  {
    id: 'it-services',
    title: 'IT Services',
    category: 'Engineering & IT',
    icon: 'Server',
    timeline: 'Ongoing / Custom',
    bestFor: 'Growing Teams & Operations',
    description:
      'End-to-end cloud setup, system maintenance, API integrations, and dependable technical support.',
    deliverables: [
      'Cloud Hosting, Domain & Server Setup',
      '3rd-Party Payment & API Integrations',
      'Database Backups & Security Hardening',
      'Dedicated Technical Support Desk',
    ],
  },
  {
    id: 'consultancy',
    title: 'Consultancy',
    category: 'Engineering & IT',
    icon: 'Compass',
    timeline: '1–2 Weeks Sprint',
    bestFor: 'Founders & Digital Transformation',
    description:
      'Practical technology roadmaps, product architecture reviews, and digital transformation guidance for startups & SMEs.',
    deliverables: [
      'Tech Stack & Architecture Blueprint',
      'MVP Scope & Budget Planning',
      'Existing Product Code & UX Audit',
      'Vendor & Scaling Advisory',
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Marketing & SEO',
    icon: 'Megaphone',
    timeline: 'Monthly Retainer',
    bestFor: 'Lead Generation & Brand Awareness',
    description:
      'Performance-driven social media, paid ads, and brand campaigns designed to generate qualified leads.',
    deliverables: [
      'Meta & Google Ads Campaign Setup',
      'Creative Copywriting & Funnel Strategy',
      'Lead Tracking & Conversion Analytics',
      'Weekly ROI & Performance Reporting',
    ],
  },
  {
    id: 'third-party-marketing',
    title: '3rd Party Marketing',
    category: 'Marketing & SEO',
    icon: 'Handshake',
    timeline: 'Campaign Based',
    bestFor: 'Market Expansion & Partner Reach',
    description:
      'Strategic affiliate, partner network, and multi-channel distribution campaigns to expand market reach.',
    deliverables: [
      'Partner & Affiliate Channel Onboarding',
      'Co-Branded Outreach Campaigns',
      'Regional & Niche Audience Targeting',
      'Attribution & Campaign Tracking',
    ],
  },
  {
    id: 'seo',
    title: 'SEO',
    category: 'Marketing & SEO',
    icon: 'Search',
    timeline: '3–6 Months Growth',
    bestFor: 'Organic Google Rankings & Local Search',
    description:
      'Technical SEO, on-page optimization, and local search strategies that put your business on page one.',
    deliverables: [
      'Technical Site & Speed Audit',
      'On-Page Keywords & Schema Markup',
      'Google Business Profile & Local SEO',
      'Monthly Keyword & Traffic Reports',
    ],
  },
];

export const FEATURED_PRODUCTS = [
  {
    id: 'app-details',
    badge: 'Live on Google Play',
    title: 'Caratone — 24K Digital Gold',
    subtitle: 'Smart Digital Gold Savings App',
    description:
      'Built by Caratone Technologies Private Limited — enabling instant 24K digital gold buying & selling, flexible daily/weekly/monthly savings, and insured SafeGold vault storage.',
    highlights: ['Instant Buy & Sell', 'Daily/Weekly Savings', 'SafeGold Insured Vaults'],
    ctaLabel: 'View Case Study',
    link: '/apps',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.caratone.app',
  },
  {
    id: 'kosmico',
    badge: 'Live on Google Play',
    title: 'Kosmico: Health & Wellness',
    subtitle: 'Ancient Wisdom for Modern Living',
    description:
      'A complete health & wellness mobile app combining natural personal care shopping (hair oils, skincare, Sweet Monk sweeteners) with AI meal/plate scanning, BP scan, step tracking, and community.',
    highlights: ['AI Meal & BP Scanner', 'Live Order Tracking', 'Android App on Play Store'],
    ctaLabel: 'View Case Study',
    link: '/kosmico',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.kosmico.wellness',
  },
];

export const TRUSTED_BRANDS = [
  { name: 'Caratone Gold', tag: 'FinTech App' },
  { name: 'Kosmico Wellness', tag: 'Health & D2C' },
  { name: 'Creato', tag: 'Digital Brand' },
];

export const TRUST_STATS = [
  { value: 2, suffix: '', label: 'Apps Live on Play Store' },
  { value: 5, suffix: '+', label: 'Projects Delivered' },
  { value: 99, suffix: '%', label: 'Uptime & Reliability' },
  { value: 100, suffix: '%', label: 'Custom-Built Code' },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Experienced Team',
    description:
      'Full-stack MERN engineers, mobile app developers, and SEO specialists working together under one roof.',
    icon: 'Users',
  },
  {
    title: 'On-Time Delivery',
    description:
      'Structured weekly sprints, live staging demos, and realistic timelines so your launch never stalls.',
    icon: 'Clock',
  },
  {
    title: 'Transparent Pricing',
    description:
      'Clear milestone-based quotes with zero hidden fees—you know exactly what you pay for at every stage.',
    icon: 'BadgeCheck',
  },
  {
    title: 'Post-Launch Support',
    description:
      'Dedicated maintenance, cloud monitoring, and growth marketing support long after your product goes live.',
    icon: 'Headphones',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Rohan Sharma',
    role: 'Founder, Kosmico Wellness',
    quote:
      'Caratone Technologies turned our wellness vision into a fast, intuitive Android app with AI meal tracking and seamless e-commerce checkout.',
    rating: 5,
    initials: 'RS',
  },
  {
    name: 'Ananya Verma',
    role: 'Director, UrbanCart Retail',
    quote:
      'Their MERN stack portal cut our order processing time in half. Weekly progress demos and transparent pricing made the entire build stress-free.',
    rating: 5,
    initials: 'AV',
  },
  {
    name: 'Vikram Mehta',
    role: 'Managing Partner, FinEdge Advisory',
    quote:
      'From technical SEO to cloud deployment, the NX-One team delivered on schedule and continues to support our growth campaigns every month.',
    rating: 5,
    initials: 'VM',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Strategy',
    duration: 'Day 1–3',
    description:
      'We understand your business goals, target users, and budget—then map out clear features, timelines, and deliverables.',
    output: 'Clear Scope & Roadmap',
  },
  {
    step: '02',
    title: 'UI/UX & Architecture',
    duration: 'Week 1–2',
    description:
      'We design clean, mobile-first interfaces and plan the database, APIs, and cloud setup so everything scales smoothly.',
    output: 'Interactive Prototype & Spec',
  },
  {
    step: '03',
    title: 'Agile Build & Testing',
    duration: 'Sprint Cycles',
    description:
      'Our engineers build in transparent milestones with regular demos, security checks, and real-device QA testing.',
    output: 'Production-Ready Code',
  },
  {
    step: '04',
    title: 'Launch, SEO & Growth',
    duration: 'Go-Live & Beyond',
    description:
      'We deploy your app or website, configure analytics & SEO, and support you with marketing and ongoing maintenance.',
    output: 'Live Platform + Growth',
  },
];

export const TECH_STACK = [
  { name: 'React & Next.js', group: 'Frontend' },
  { name: 'Node.js & Express', group: 'Backend' },
  { name: 'MongoDB', group: 'Database' },
  { name: 'Android & iOS', group: 'Mobile' },
  { name: 'Tailwind CSS', group: 'UI System' },
  { name: 'Cloud & REST APIs', group: 'Infrastructure' },
  { name: 'Technical SEO', group: 'Search' },
  { name: 'Meta & Google Ads', group: 'Growth' },
];

export const FAQS = [
  {
    question: 'What IT and digital services does Caratone Technologies provide?',
    answer:
      'We handle the complete digital lifecycle under one roof: Mobile App Development (Android & iOS), Custom Web & MERN Stack Portals, IT Support & Cloud Setup, Technical Consultancy, SEO, Digital Marketing, and 3rd Party Partner Marketing.',
  },
  {
    question: 'How do you start and manage a new project?',
    answer:
      'Every project starts with a free discovery call or in-person meeting at our NX-One office. We share a clear milestone plan, design the UI/UX first for your approval, build in weekly demos, and then handle deployment and post-launch support.',
  },
  {
    question: 'How long does it take to build a website or mobile app?',
    answer:
      'A standard business website takes 2–3 weeks, custom MERN web portals take 3–6 weeks, and full-featured mobile apps typically take 4–8 weeks depending on integrations and features.',
  },
  {
    question: 'Do you provide support and marketing after launch?',
    answer:
      'Yes. Unlike agencies that disappear after delivery, we offer ongoing IT maintenance, server monitoring, SEO, and performance marketing so your product keeps growing.',
  },
];
