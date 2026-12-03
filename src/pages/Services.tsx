import React from 'react';
import { motion } from 'framer-motion';
import {
  Code, Cloud, Brain, Target, Briefcase, Megaphone,
  Settings, Palette, Search,
  CheckCircle
} from 'lucide-react';
import Tagline from '../components/Tagline';
import CaseStudiesSection from '../components/CaseStudiesSection';
import CtaBand from '../components/CtaBand';
import { Reveal, Stagger, StaggerItem, HeroReveal } from '../components/Reveal';

const Services: React.FC = () => {
  const services = [
    {
      icon: Brain,
      title: 'AI & ML Solutions',
      description:
        'AI and machine learning that automate work, improve decisions, and personalise experiences in production.',
      features: [
        'Predictive Analytics & Forecasting',
        'Natural Language Processing',
        'Chatbots & Conversational AI',
        'Generative AI & LLM Integration',
        'Intelligent Process Automation',
        'Model Training, Deployment & Monitoring',
      ],
      delay: 0,
    },
    {
      icon: Cloud,
      title: 'SaaS',
      description:
        'Scalable SaaS products for web and mobile apps—built to launch faster and grow with confidence.',
      features: [
        'Multi-tenant SaaS Architecture',
        'Web Dashboards & Customer Portals',
        'iOS & Android SaaS Applications',
        'Subscription & Role-based Access',
        'Cloud Hosting & Scalability',
        'Admin Panels & Analytics',
      ],
      delay: 0.1,
    },
    {
      icon: Code,
      title: 'Software Development',
      description:
        'Custom web and mobile software engineered around your workflows for long-term growth.',
      features: [
        'Custom Web Application Development',
        'Mobile App Development (iOS & Android)',
        'API Development & Integration',
        'Legacy System Modernization',
        'Scalable Architecture Design',
        'Quality Assurance & Testing',
      ],
      delay: 0.2,
    },
    {
      icon: Target,
      title: 'Lead Generation',
      description:
        'Attract, capture, and convert prospects with high-converting experiences and clear tracking.',
      features: [
        'High-converting Landing Pages',
        'Lead Capture Forms & CTAs',
        'CRM & Funnel Integration',
        'Campaign Tracking & Attribution',
        'A/B Testing & Conversion Optimization',
        'Performance Reporting Dashboards',
      ],
      delay: 0.3,
    },
    {
      icon: Briefcase,
      title: 'Business Consultancy',
      description:
        'Clarify digital priorities, improve processes, and choose technology for growth-ready execution.',
      features: [
        'Digital Transformation Roadmaps',
        'Process & Operations Assessment',
        'Technology Stack Advisory',
        'Product Discovery Workshops',
        'MVP Planning & Prioritization',
        'KPI Definition & Success Metrics',
      ],
      delay: 0.4,
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description:
        'Campaigns and content strategies that strengthen brand visibility and measurable growth.',
      features: [
        'Brand & Messaging Strategy',
        'Social Media Marketing',
        'Search Engine Optimization (SEO)',
        'Paid Campaigns & Media Support',
        'Email Marketing Journeys',
        'Analytics & Performance Insights',
      ],
      delay: 0.5,
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description:
        'Workshops and interviews to understand your goals, users, and success metrics—delivering a clear scope, roadmap, and timeline.',
      icon: Search,
    },
    {
      step: '02',
      title: 'Design & Architecture',
      description:
        'We turn requirements into wireframes, prototypes, and a technical blueprint, validating UX, data, and security early.',
      icon: Palette,
    },
    {
      step: '03',
      title: 'Development & Testing',
      description:
        'Iterative sprints with regular demos, plus testing and code reviews to keep quality high as features come together.',
      icon: Code,
    },
    {
      step: '04',
      title: 'Deployment & Support',
      description:
        'We handle release, deployment, and onboarding, then provide ongoing monitoring and enhancements as your partner.',
      icon: Settings,
    },
  ];

  return (
    <div className="min-h-screen pt-14 md:pt-20">
      {/* Hero Section with background video */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#050816]">
        <video
          className="absolute inset-0 z-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          src="./services.mp4"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#050816]/80 via-black/65 to-[#050816]/90" />
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_top,_rgba(42,178,242,0.18),_transparent_55%)]" />
        <div className="container-custom relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <HeroReveal className="flex justify-center mb-6">
              <Tagline />
            </HeroReveal>
            <HeroReveal delay={0.12}>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Our <span className="text-[#76d3ff]">Services</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.24}>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                End-to-end services spanning AI &amp; ML, SaaS, Software Development, Lead
                Generation, Consultancy &amp; Digital Marketing—strategy and execution in one place.
              </p>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section-padding">
        <div className="container-custom">
          <Reveal className="glass-card p-8 md:p-12 max-w-5xl mx-auto" direction="scale">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3 text-center">
              How We Deliver
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center section-fade-line">
              A Delivery Approach Built on <span className="text-[#76d3ff]">Clarity &amp; Trust</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed text-center max-w-3xl mx-auto">
              We treat every project as a partnership—learning your goals, delivering in clear
              iterations, and building with quality, security, and scalability from day one. From
              product engineering to Lead Generation, Consultancy &amp; Digital Marketing, we keep
              technology and growth aligned with honest timelines and dedicated support.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding pt-0 md:pt-0">
        <div className="container-custom">
          <Reveal className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">
              What We <span className="text-[#76d3ff]">Offer</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              Six core capabilities that work independently or together, so you can start with
              the service you need most and expand as your ambitions grow.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-12" stagger={0.1}>
            {services.map((service) => (
              <StaggerItem key={service.title}>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="glass-card p-8 h-full"
                >
                  <div className="mb-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-14 h-14 rounded-xl icon-chip flex items-center justify-center flex-shrink-0 icon-float glow-pulse">
                        <service.icon size={32} className="text-[#2ab2f2]" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-slate-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-white mb-4">What we offer:</h4>
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: featureIndex * 0.04, duration: 0.35 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3"
                      >
                        <CheckCircle size={20} className="flex-shrink-0 text-[#2ab2f2]" />
                        <span className="text-slate-400">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <Reveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 section-fade-line">
              Our Development <span className="text-[#76d3ff]">Process</span>
            </h2>
            <p className="text-base text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              A transparent methodology with clear deliverables in each phase—so you stay informed
              from kickoff to launch.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" stagger={0.1}>
            {process.map((step, index) => (
              <StaggerItem key={step.step}>
                <motion.div whileHover={{ y: -8 }} className="glass-card p-6 text-center h-full">
                  <div className="relative">
                    <div className="w-20 h-20 icon-chip rounded-full flex items-center justify-center mx-auto mb-6 glow-pulse">
                      <step.icon size={32} className="text-[#2ab2f2]" />
                    </div>
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-[#2ab2f2]/30 transform translate-x-4"></div>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-[#2ab2f2] mb-2">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Case Studies teaser */}
      <CaseStudiesSection showAllDetails={false} />

      <CtaBand
        title="Ready to Get Started?"
        description="Tell us whether you need AI & ML, SaaS, software development, lead generation, consultancy, or digital marketing—and we will help shape the right plan."
        buttonText="Start Your Project"
        buttonTo="/contact"
        emailNote="contact@octazentechnologies.com"
      />
    </div>
  );
};

export default Services;
