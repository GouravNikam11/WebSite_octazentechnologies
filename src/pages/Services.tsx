import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code, Cloud, Brain, Target, Briefcase, Megaphone,
  Settings, Palette, Search,
  ArrowRight, CheckCircle
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Tagline from '../components/Tagline';
import CaseStudiesSection from '../components/CaseStudiesSection';
import CtaBand from '../components/CtaBand';
import { Reveal, Stagger, StaggerItem, HeroReveal } from '../components/Reveal';

const Services: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  const services = [
    {
      icon: Brain,
      title: 'AI & ML Solutions',
      description:
        'We apply artificial intelligence and machine learning where they create measurable business value—automating repetitive work, improving decisions, and personalising customer experiences. Our team takes ideas from experimentation into production with the integrations, monitoring, and safeguards needed for reliable use. The result is intelligent capability embedded in your products and operations, not isolated demos.',
      features: [
        'Predictive Analytics & Forecasting',
        'Natural Language Processing',
        'Recommendation Systems',
        'Chatbots & Conversational AI',
        'Generative AI & LLM Integration',
        'Computer Vision Solutions',
        'Intelligent Process Automation',
        'Model Training, Deployment & Monitoring',
      ],
      delay: 0,
    },
    {
      icon: Cloud,
      title: 'SaaS',
      description:
        'We design and build SaaS products for web and mobile that scale with your users, subscriptions, and feature roadmap. From multi-tenant architecture to billing-ready workflows and polished interfaces, we help you launch faster and operate with confidence. Whether you are validating an MVP or strengthening a live platform, we focus on reliability, usability, and growth-ready foundations.',
      features: [
        'Multi-tenant SaaS Architecture',
        'Web Dashboards & Customer Portals',
        'iOS & Android SaaS Applications',
        'Subscription & Role-based Access',
        'API-first Product Design',
        'Cloud Hosting & Scalability',
        'Admin Panels & Analytics',
        'Ongoing Product Iteration & Support',
      ],
      delay: 0.1,
    },
    {
      icon: Code,
      title: 'Software Development',
      description:
        'We design and build custom software around the way your business actually works—from customer-facing platforms to internal tools. Every solution is engineered for performance, maintainability, and long-term growth, with clear communication throughout delivery. Our experience includes healthcare and courier systems delivered as web portals with iOS and Android applications.',
      features: [
        'Custom Web Application Development',
        'Mobile App Development (iOS & Android)',
        'API Development & Integration',
        'Legacy System Modernization',
        'Workflow Automation & Dashboards',
        'Scalable Architecture Design',
        'Quality Assurance & Testing',
        'Maintenance & Continuous Improvement',
      ],
      delay: 0.2,
    },
    {
      icon: Target,
      title: 'Lead Generation',
      description:
        'We help you attract, capture, and convert the right prospects with digital experiences built for clarity and action. From landing pages and lead forms to nurture-ready workflows, we align messaging, design, and tracking so your pipeline becomes more predictable. Our approach connects marketing touchpoints with practical technology so leads do not get lost between channels.',
      features: [
        'High-converting Landing Pages',
        'Lead Capture Forms & CTAs',
        'CRM & Funnel Integration',
        'Campaign Tracking & Attribution',
        'A/B Testing & Conversion Optimization',
        'Automated Lead Routing',
        'Lead Magnets & Content Funnels',
        'Performance Reporting Dashboards',
      ],
      delay: 0.3,
    },
    {
      icon: Briefcase,
      title: 'Business Consultancy',
      description:
        'We partner with leadership teams to clarify digital priorities, improve processes, and choose technology that supports real growth. Our consultancy blends business understanding with technical depth, so recommendations are practical, sequenced, and ready to execute. From discovery workshops to roadmap planning, we help you reduce risk and move forward with confidence.',
      features: [
        'Digital Transformation Roadmaps',
        'Process & Operations Assessment',
        'Technology Stack Advisory',
        'Product Discovery Workshops',
        'MVP Planning & Prioritization',
        'Vendor & Build-vs-Buy Guidance',
        'Delivery Process Improvement',
        'KPI Definition & Success Metrics',
      ],
      delay: 0.4,
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description:
        'We create digital marketing programs that strengthen brand presence and drive meaningful engagement across the channels your audience actually uses. Strategy, creative, and performance tracking work together so campaigns are measurable and continuously improved. Whether you need awareness, lead flow, or stronger digital storytelling, we keep every initiative aligned to business outcomes.',
      features: [
        'Brand & Messaging Strategy',
        'Social Media Marketing',
        'Search Engine Optimization (SEO)',
        'Paid Campaigns & Media Support',
        'Content Creation & Campaign Assets',
        'Email Marketing Journeys',
        'Analytics & Performance Insights',
        'Landing Page & Funnel Optimization',
      ],
      delay: 0.5,
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description:
        'We begin with workshops and stakeholder interviews to understand your goals, users, constraints, and success metrics. The outcome is a clear scope, prioritised roadmap, and realistic timeline and budget, so everyone starts aligned.',
      icon: Search,
    },
    {
      step: '02',
      title: 'Design & Architecture',
      description:
        'Our designers and architects translate requirements into wireframes, interactive prototypes, and a technical blueprint. We validate key decisions early, covering user experience, data models, integrations, and security, to avoid costly changes later.',
      icon: Palette,
    },
    {
      step: '03',
      title: 'Development & Testing',
      description:
        'We build in iterative sprints with regular demos, so you see working software throughout, not just at the end. Automated and manual testing, code reviews, and performance checks keep quality high as features come together.',
      icon: Code,
    },
    {
      step: '04',
      title: 'Deployment & Support',
      description:
        'We handle release planning, production deployment, and user onboarding, then stay on as your partner. Ongoing monitoring, maintenance, and enhancements keep your solution secure, fast, and aligned with your evolving business.',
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
                We offer end-to-end services that help your business grow, innovate, and succeed in
                the digital age. From AI &amp; ML solutions and SaaS platforms to software
                development, lead generation, business consultancy, and digital marketing, Octazen
                brings strategy and execution together. Every engagement is shaped around clear goals,
                practical delivery, and long-term value.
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
            <Stagger className="space-y-6 text-slate-300 text-lg leading-relaxed" stagger={0.15}>
              <StaggerItem>
                <p>
                  At Octazen Technologies, we treat every project as a partnership. We begin by
                  learning your business, your customers, and the outcomes you care about, then we
                  translate that understanding into a practical technical plan. Our cross-functional
                  teams of engineers, designers, and quality specialists work in short, transparent
                  iterations, so you always know what has been built, what is next, and how it
                  supports your goals.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p>
                  Quality, security, and scalability are part of our definition of done, not
                  afterthoughts. Alongside product engineering, we support growth through lead
                  generation, consultancy, and digital marketing so technology and commercial
                  outcomes stay aligned. We have also delivered a Healthcare System with a web
                  portal and iOS and Android apps, as well as courier and logistics platforms,
                  proving we can coordinate web, mobile, and cloud into one dependable experience.
                  Clear communication, honest timelines, and dedicated post-launch support mean
                  you can focus on growing your business while we keep your technology and
                  go-to-market moving forward.
                </p>
              </StaggerItem>
            </Stagger>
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
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-16 h-16 rounded-xl icon-chip flex items-center justify-center flex-shrink-0 icon-float glow-pulse">
                      <service.icon size={40} className="text-[#2ab2f2]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {service.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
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
                        <span className="text-slate-300">{feature}</span>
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
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              We follow a proven, transparent methodology so your project is delivered on time,
              within budget, and beyond expectations. Each phase has clear deliverables and
              review points, keeping you informed and in control from kickoff to launch and
              beyond.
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
        secondaryText="Share your goals with our team and we will respond with a clear approach, honest estimates, and the right next steps."
        buttonText="Start Your Project"
        buttonTo="/contact"
        emailNote="contact@octazentechnologies.com"
      />
    </div>
  );
};

export default Services;
