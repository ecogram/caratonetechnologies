import { COMPANY_INFO } from '../data/siteData';
import { AnimatedSection } from '../animations';

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <span className="text-xs font-bold uppercase tracking-widest text-[#E31E24]">Legal</span>
          <h1 className="mt-2 text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Effective Date: December 12, 2026 | {COMPANY_INFO.domain}
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#4A4A4A] sm:text-base">
            <div>
              <h2 className="text-lg font-bold text-[#1A1A1A]">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit our contact form on {COMPANY_INFO.domain}, we collect the details you
                provide such as your name, email address, phone number, selected service, and project
                message. We may also collect standard analytics data (such as page views and device
                type) to improve website performance.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#1A1A1A]">2. How We Use Your Information</h2>
              <p className="mt-2">
                We use your information strictly to respond to your enquiries, provide requested
                quotes or technical consultancy, and improve our services. We never sell or rent your
                personal data to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#1A1A1A]">3. Cookies &amp; Analytics</h2>
              <p className="mt-2">
                Our website may use essential cookies and analytics tools (such as Google Analytics)
                to understand traffic patterns and improve user experience. You can disable cookies in
                your browser settings at any time.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#1A1A1A]">4. Data Security &amp; Retention</h2>
              <p className="mt-2">
                Enquiry submissions are transmitted over HTTPS and stored securely. We retain enquiry
                records only as long as necessary to fulfill your request or meet legal obligations.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#1A1A1A]">5. Your Rights &amp; Contact</h2>
              <p className="mt-2">
                You may request access to, correction of, or deletion of your personal data at any
                time by emailing us at{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-semibold text-[#E31E24] underline"
                >
                  {COMPANY_INFO.email}
                </a>
                .
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
