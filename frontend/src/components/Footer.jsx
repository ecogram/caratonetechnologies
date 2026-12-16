import { Link } from 'react-router-dom';
import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteData';

const SOCIAL_LINKS = [
  { label: 'Website', href: `https://${COMPANY_INFO.domain}`, icon: Globe, external: true },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${COMPANY_INFO.whatsappNumber}`,
    icon: MessageCircle,
    external: true,
  },
  { label: 'Email', href: `mailto:${COMPANY_INFO.email}`, icon: Mail, external: false },
  {
    label: 'Call',
    href: `tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`,
    icon: Phone,
    external: false,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-[#1A1A1A] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 rounded-lg bg-white px-3 py-2">
              <img
                src="/logo.png"
                alt="Caratone Technologies Logo"
                loading="lazy"
                className="h-8 w-auto"
              />
              <span className="text-sm font-bold text-[#1A1A1A]">Caratone Technologies</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              {COMPANY_INFO.description}
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-700 bg-gray-800/60 text-gray-300 transition-colors hover:border-[#E31E24] hover:bg-[#E31E24] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#portfolio" className="transition-colors hover:text-white">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/apps" className="transition-colors hover:text-white">
                  Caratone App
                </Link>
              </li>
              <li>
                <Link to="/kosmico" className="transition-colors hover:text-white">
                  Kosmico Wellness
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Reach Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E31E24]" />
                <span>{COMPANY_INFO.location.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E31E24]" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E31E24]" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#E31E24]" />
                <span>{COMPANY_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 text-xs text-gray-400 sm:flex-row">
          <p>
            © {year} {COMPANY_INFO.name} ({COMPANY_INFO.domain}). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/privacy-policy#terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="hover:text-white">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
