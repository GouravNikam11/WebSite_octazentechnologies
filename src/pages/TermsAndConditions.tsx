import React from 'react';
import { Link } from 'react-router-dom';
import Tagline from '../components/Tagline';
import { Reveal, HeroReveal } from '../components/Reveal';

const TermsAndConditions: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen pt-14 md:pt-20 pb-16 bg-[#050816]">
      <div className="container-custom max-w-4xl">
        <HeroReveal className="mb-8">
          <Tagline />
        </HeroReveal>
        <HeroReveal delay={0.1}>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Terms &amp; <span className="text-[#76d3ff]">Conditions</span>
          </h1>
        </HeroReveal>
        <HeroReveal delay={0.18}>
          <p className="text-slate-400 mb-10">Effective date: {year}</p>
        </HeroReveal>

        <div className="glass-card p-6 md:p-10 space-y-8 text-slate-400 leading-relaxed">
          <Reveal delay={0.05 * 0}>
            <section>
              <p>
                Welcome to Octazen Technologies. These Terms &amp; Conditions (&quot;Terms&quot;)
                govern your access to and use of our website and related online materials. By browsing
                or using this website, you agree to be bound by these Terms. If you do not agree,
                please discontinue use of the site. Specific client engagements for AI &amp; ML
                solutions, SaaS, software development, lead generation, business consultancy, or
                digital marketing may be covered by separate written agreements that take precedence
                for those services.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 1}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">1. About Octazen</h2>
              <p>
                Octazen Technologies provides technology and digital business services, including
                software and product development, SaaS platforms, AI &amp; ML solutions, lead
                generation, business consultancy, and digital marketing. Content on this website is
                provided for general informational purposes and does not create a binding client
                relationship unless confirmed in a formal proposal, statement of work, or contract.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 2}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">2. Eligibility and Acceptable Use</h2>
              <p className="mb-3">
                You agree to use this website only for lawful purposes and in a manner that does not
                infringe the rights of others or restrict their use of the site. You must not:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Attempt to gain unauthorized access to systems, data, or networks</li>
                <li>Interfere with or disrupt the website, servers, or related infrastructure</li>
                <li>Upload or transmit malware, harmful code, or abusive content</li>
                <li>Scrape, harvest, or misuse contact details or website content without permission</li>
                <li>Misrepresent your identity or affiliation when contacting us</li>
                <li>Use the site for any fraudulent, illegal, or harmful activity</li>
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 3}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">3. Intellectual Property</h2>
              <p>
                All text, graphics, logos, icons, images, videos, software references, branding, and
                other materials on this website are owned by Octazen Technologies or used under
                license, unless otherwise stated. You may view and share pages for personal or
                internal business reference, but you may not copy, modify, distribute, republish, or
                commercially exploit any content without our prior written consent. Client project
                work, case studies, and deliverables remain subject to the ownership and license terms
                set out in the relevant project agreement.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 4}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">4. Website Content and Accuracy</h2>
              <p>
                We aim to keep website information accurate and up to date, including descriptions of
                services, case studies, technologies, and career opportunities. However, content may
                contain errors, omissions, or outdated details. We reserve the right to update,
                correct, or remove content at any time without notice. Website content should not be
                treated as professional, legal, financial, or technical advice for a specific
                situation unless we have expressly agreed to provide such advice in writing.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 5}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">5. Inquiries, Proposals, and Services</h2>
              <p>
                Submitting a contact form, email, or inquiry does not obligate Octazen to provide
                services. Any commercial engagement begins only after mutual written agreement on
                scope, fees, timelines, and deliverables. Estimates shared during discovery are
                indicative unless confirmed in a signed proposal or contract. Clients remain
                responsible for providing timely information, access, and decisions needed for
                delivery under their project agreement.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 6}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">6. Third-Party Links and Tools</h2>
              <p>
                This website may include links to third-party websites, tools, or platforms. Those
                resources are provided for convenience only. Octazen does not control and is not
                responsible for third-party content, policies, or practices. Accessing external sites
                is at your own risk, and you should review their terms and privacy notices separately.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 7}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">7. Privacy</h2>
              <p>
                Your use of this website is also governed by our{' '}
                <Link className="text-[#2ab2f2] hover:underline" to="/privacy-policy">
                  Privacy Policy
                </Link>
                , which explains how we collect and handle personal information. By using the site,
                you acknowledge that you have read that policy.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 8}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">8. Disclaimer of Warranties</h2>
              <p>
                The website and its content are provided on an &quot;as is&quot; and &quot;as
                available&quot; basis without warranties of any kind, whether express or implied,
                including but not limited to warranties of merchantability, fitness for a particular
                purpose, accuracy, or non-infringement. We do not warrant that the site will be
                uninterrupted, error-free, secure, or free of viruses or other harmful components.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 9}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">9. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, Octazen Technologies and its directors,
                employees, and partners shall not be liable for any indirect, incidental, special,
                consequential, or punitive damages, or any loss of profits, data, goodwill, or
                business opportunities arising from or related to your use of—or inability to use—this
                website or its content. Our total liability for any claim arising from website use
                shall not exceed the amount you paid us, if any, for accessing the website content, or
                a nominal amount where no payment was made.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 10}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">10. Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless Octazen Technologies from and against any
                claims, damages, losses, liabilities, and expenses (including reasonable legal fees)
                arising out of your misuse of the website, violation of these Terms, or infringement
                of any rights of a third party.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 11}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">11. Changes to These Terms</h2>
              <p>
                We may revise these Terms at any time by updating this page. The effective date above
                reflects the latest version. Continued use of the website after changes are posted
                constitutes acceptance of the updated Terms. If you do not agree to the revised Terms,
                you should stop using the site.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 12}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">12. Governing Law</h2>
              <p>
                These Terms are governed by the laws of India, without regard to conflict-of-law
                principles. Any disputes arising from or relating to these Terms or use of the website
                shall be subject to the exclusive jurisdiction of the courts located in India, unless
                otherwise required by applicable law or a separate written agreement.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05 * 13}>
            <section>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3">13. Contact Information</h2>
              <p className="mb-2">
                For questions about these Terms &amp; Conditions, please contact:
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

export default TermsAndConditions;
