import React from 'react';
import { Link } from 'react-router-dom';
import Tagline from '../components/Tagline';
import { Reveal, HeroReveal } from '../components/Reveal';

const PrivacyPolicy: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen pt-14 md:pt-20 pb-16 bg-[#050816]">
      <div className="container-custom max-w-4xl">
        <HeroReveal className="mb-8">
          <Tagline />
        </HeroReveal>
        <HeroReveal delay={0.1}>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Privacy <span className="text-[#76d3ff]">Policy</span>
          </h1>
        </HeroReveal>
        <HeroReveal delay={0.18}>
          <p className="text-slate-400 mb-10">Last updated: {year}</p>
        </HeroReveal>

        <div className="glass-card p-6 md:p-10 space-y-8 text-slate-400 leading-relaxed">
          <Reveal delay={0.05 * 0}>
            <section>
              <p>
                Octazen Technologies (&quot;Octazen,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
                respects your privacy and is committed to protecting the personal information you share
                with us. This Privacy Policy explains how we collect, use, store, and protect information
                when you visit our website, contact us, or engage with our services—including AI &amp; ML
                solutions, SaaS, software development, lead generation, business consultancy, and digital
                marketing. By using our website or services, you agree to the practices described below.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 1}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">1. Information We Collect</h2>
              <p className="mb-3">
                We collect information in the following ways:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <span className="text-white font-medium">Information you provide:</span> name, email
                  address, phone number, company details, and any message or project information you submit
                  through our contact forms, email, phone, or messaging channels.
                </li>
                <li>
                  <span className="text-white font-medium">Usage information:</span> pages visited,
                  referring URLs, browser type, device type, approximate location, and interaction
                  patterns that help us understand how our website is used.
                </li>
                <li>
                  <span className="text-white font-medium">Technical data:</span> IP address, cookies,
                  and similar technologies that support site functionality, security, and performance.
                </li>
                <li>
                  <span className="text-white font-medium">Career-related information:</span> if you
                  apply for a role, we may collect resume details, work history, and other information
                  you choose to share for recruitment purposes.
                </li>
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 2}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">2. How We Use Your Information</h2>
              <p className="mb-3">We use collected information to:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Respond to inquiries, proposals, and support requests</li>
                <li>Deliver, manage, and improve our products and services</li>
                <li>Communicate project updates, service notices, and relevant business information</li>
                <li>Analyze website performance and enhance user experience</li>
                <li>Protect against fraud, abuse, and unauthorized access</li>
                <li>Comply with applicable legal and regulatory obligations</li>
                <li>Evaluate job applications and manage hiring processes</li>
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 3}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">3. Cookies and Tracking Technologies</h2>
              <p>
                Our website may use cookies and similar technologies to remember preferences, measure
                traffic, and improve functionality. You can control or disable cookies through your
                browser settings. Please note that disabling certain cookies may affect how some parts
                of the site work. We do not use cookies to sell your personal information.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 4}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">4. How We Share Information</h2>
              <p className="mb-3">
                We do not sell your personal information. We may share information only in limited
                circumstances, such as:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  With trusted service providers who help us operate our website, communications,
                  hosting, analytics, or business tools, under appropriate confidentiality obligations
                </li>
                <li>
                  When required by law, regulation, legal process, or to protect the rights, safety,
                  and security of Octazen, our clients, or the public
                </li>
                <li>
                  In connection with a business transfer, merger, or reorganization, where permitted
                  by applicable law
                </li>
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 5}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">5. Data Retention</h2>
              <p>
                We retain personal information only for as long as needed to fulfill the purposes
                described in this policy, provide services, resolve disputes, enforce agreements, and
                meet legal or business requirements. When information is no longer needed, we take
                reasonable steps to delete, anonymize, or securely archive it.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 6}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">6. Data Security</h2>
              <p>
                We implement reasonable administrative, technical, and organizational measures to
                protect personal information against unauthorized access, loss, misuse, or alteration.
                While we strive to safeguard your data, no method of transmission or storage over the
                internet is completely secure, and we cannot guarantee absolute security.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 7}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">7. Your Rights and Choices</h2>
              <p className="mb-3">
                Depending on applicable law, you may have the right to:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Request access to the personal information we hold about you</li>
                <li>Request correction of inaccurate or incomplete information</li>
                <li>Request deletion of your personal information, subject to legal exceptions</li>
                <li>Object to or restrict certain processing activities</li>
                <li>Withdraw consent where processing is based on consent</li>
              </ul>
              <p className="mt-3">
                To exercise these rights, contact us using the details below. We may need to verify
                your identity before fulfilling a request.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 8}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">8. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites or services. We are not
                responsible for the privacy practices or content of those external sites. We encourage
                you to review their privacy policies before providing any personal information.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 9}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">9. Children&apos;s Privacy</h2>
              <p>
                Our website and services are intended for business and professional use and are not
                directed to children under 16. We do not knowingly collect personal information from
                children. If you believe a child has provided us with personal information, please
                contact us so we can take appropriate action.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 10}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">10. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our
                practices, technology, or legal requirements. The &quot;Last updated&quot; date at the
                top of this page will indicate when changes were made. Continued use of our website
                after updates constitutes acceptance of the revised policy.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 11}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">11. Contact Us</h2>
              <p className="mb-2">
                If you have questions about this Privacy Policy or how we handle personal information,
                please contact us:
              </p>
              <ul className="list-none space-y-1">
                <li>
                  Email:{' '}
                  <a
                    className="text-[#2ab2f2] hover:underline"
                    href="mailto:contact@octazentechnologies.com"
                  >
                    contact@octazentechnologies.com
                  </a>
                </li>
                <li>
                  Phone:{' '}
                  <a className="text-[#2ab2f2] hover:underline" href="tel:+918087325950">
                    +91 808 732 5950
                  </a>
                </li>
                <li>
                  Contact page: <Link className="text-[#2ab2f2] hover:underline" to="/contact">octazentechnologies.com/contact</Link>
                </li>
              </ul>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
