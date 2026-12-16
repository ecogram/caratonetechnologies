import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteData';
import { AnimatedSection } from '../animations';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

const INPUT_CLASS =
  'mt-1.5 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-[#1A1A1A] outline-none transition-all duration-200 focus:border-[#E31E24] focus:ring-4 focus:ring-[#E31E24]/15 focus:shadow-[0_0_12px_rgba(227,30,36,0.12)]';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[0].title;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: initialService,
    message: '',
    website: '', // honeypot
  });

  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const paramService = searchParams.get('service');
    if (paramService && SERVICES.some((s) => s.title === paramService)) {
      setFormData((prev) => ({ ...prev, service: paramService }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send enquiry. Please try again.');
      }

      setStatus({
        type: 'success',
        message: data.message || 'Thank you! Your enquiry has been submitted.',
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        service: SERVICES[0].title,
        message: '',
        website: '',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Network error. Please try again shortly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Caratone Technologies, I am interested in ${formData.service}.`
  )}`;

  return (
    <section className="bg-gradient-to-b from-[#FFF7F7] to-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">
              Get In Touch
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl">
              Contact Caratone Technologies
            </h1>
            <p className="mt-3 text-base text-[#4A4A4A]">
              Tell us about your app, website, or marketing goals and our team will respond
              promptly.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="mt-12 grid gap-8 lg:grid-cols-5">
            {/* Contact Details Sidebar */}
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <h2 className="text-lg font-bold text-[#1A1A1A]">Office &amp; Direct Contact</h2>
                <div className="mt-6 space-y-5 text-sm text-[#4A4A4A]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E31E24]" />
                    <div>
                      <p className="font-semibold text-[#1A1A1A]">
                        {COMPANY_INFO.location.building}
                      </p>
                      <p>{COMPANY_INFO.location.full}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#E31E24]" />
                    <div>
                      <p className="font-semibold text-[#1A1A1A]">Email</p>
                      <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#E31E24]">
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E31E24]" />
                    <div>
                      <p className="font-semibold text-[#1A1A1A]">Phone</p>
                      <a
                        href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                        className="hover:text-[#E31E24]"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E31E24]" />
                    <div>
                      <p className="font-semibold text-[#1A1A1A]">Working Hours</p>
                      <p>{COMPANY_INFO.hours}</p>
                    </div>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-motion mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E31E24] bg-white px-4 py-2.5 text-sm font-semibold text-[#E31E24] shadow-2xs hover:bg-[#E31E24] hover:text-white hover:shadow-md"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm sm:p-8 lg:col-span-3">
              <h2 className="text-xl font-bold text-[#1A1A1A]">Send us an Enquiry</h2>

              <AnimatePresence>
                {status.type === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="mt-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                    <span>{status.message}</span>
                  </motion.div>
                )}

                {status.type === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Honeypot field */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#1A1A1A]">
                      Full Name <span className="text-[#E31E24]">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1A1A1A]">
                      Email Address <span className="text-[#E31E24]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#1A1A1A]">
                      Phone Number <span className="text-[#E31E24]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXXXXXXX"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-[#1A1A1A]">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={`${INPUT_CLASS} bg-white`}
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#1A1A1A]">
                    Project Details / Message <span className="text-[#E31E24]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us briefly about your project or requirements..."
                    className={INPUT_CLASS}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-motion inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#C4161B] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="btn-arrow h-4 w-4" />
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
              </form>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
