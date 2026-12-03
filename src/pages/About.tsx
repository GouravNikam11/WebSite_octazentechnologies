import React from 'react';
import { motion } from 'framer-motion';
import { Reveal, Stagger, StaggerItem, HeroReveal } from '../components/Reveal';
import {
  Target, Eye, Heart, Users, Award, Zap, CheckCircle,
  ShieldCheck, Rocket, Layers, MessageSquare,
} from 'lucide-react';
import Tagline from '../components/Tagline';
import CaseStudiesSection from '../components/CaseStudiesSection';
import CtaBand from '../components/CtaBand';

const About: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description:
        'We love what we build. Passion for technology drives us to deliver polished, reliable products from idea to launch.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description:
        'We work closely with clients, share progress openly, and build strong partnerships on trust and clear communication.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description:
        'We hold a high standard in code quality and service, delivering dependable products that stay maintainable over time.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description:
        'We explore new technologies and apply them where they add real value—solving business problems in smarter ways.',
    },
  ];

  const timeline = [
    {
      year: 'May 2025',
      title: 'Humble Beginnings',
      description:
        'Octazen was founded to make technology accessible for businesses, earning trust through honest communication and dependable delivery.',
    },
    {
      year: 'Oct 2025',
      title: 'Growing Partnerships',
      description:
        'We expanded our team and delivered end-to-end mobile and web solutions, building long-term client relationships through ongoing support.',
    },
    {
      year: 'March 2026',
      title: 'Scaling Delivery',
      description:
        'We introduced QA automation and DevOps practices to ship faster with quality, using clear release pipelines and measurable quality gates.',
    },
    {
      year: 'July 2026',
      title: 'Forward Together',
      description:
        'We continue innovating with AI, cloud-native platforms, and human-centered design to build secure, scalable products clients can trust.',
    },
  ];

  const reasons = [
    {
      icon: ShieldCheck,
      title: 'Leadership experience in IT delivery',
      description:
        'Our founders bring seasoned industry experience, so projects are guided by people who have planned, shipped, and supported real production systems.',
    },
    {
      icon: MessageSquare,
      title: 'Agile methodology with a client-first approach',
      description:
        'Short iterations, regular demos, and transparent communication keep you informed and in control, and let us adapt quickly as priorities change.',
    },
    {
      icon: Rocket,
      title: 'Timely MVP delivery and scalability for future growth',
      description:
        'We help you reach the market quickly with a focused MVP, built on an architecture that can scale smoothly as your users and ambitions grow.',
    },
    {
      icon: Layers,
      title: 'Secure, optimized, and maintainable codebase',
      description:
        'Clean structure, sensible documentation, and security-minded practices mean your product is easier to extend, easier to support, and safer to run.',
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
          src="./about.mp4"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#050816]/80 via-black/65 to-[#050816]/90" />
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_top,_rgba(42,178,242,0.18),_transparent_55%)]" />
        <div className="container-custom relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <HeroReveal delay={0}>
              <div className="flex justify-center mb-6">
                <Tagline />
              </div>
            </HeroReveal>
            <HeroReveal delay={0.1}>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                About <span className="text-[#76d3ff]">Octazen</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.2}>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                We are passionate technologists transforming businesses through innovative digital
                solutions—blending engineering depth with real business understanding.
              </p>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <Reveal className="text-center mb-14 max-w-3xl mx-auto">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Who We Are
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">
              Purpose That Guides Our Work
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed mt-6">
              Everything we do at Octazen starts with a simple question: how can technology make
              this business stronger? Our mission and vision guide every project and partnership.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card p-8 md:p-10"
            >
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 rounded-2xl icon-chip flex items-center justify-center mr-4 icon-float">
                  <Target size={28} className="text-[#2ab2f2]" />
                </div>
                <h2 className="text-3xl font-bold text-white">Our Mission</h2>
              </div>
              <p className="text-lg text-slate-400 leading-relaxed">
                To empower businesses with technology that drives growth, efficiency, and
                innovation—listening first, then delivering practical, user-focused solutions
                with measurable results.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card p-8 md:p-10"
            >
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 rounded-2xl icon-chip flex items-center justify-center mr-4 icon-float">
                  <Eye size={28} className="text-[#2ab2f2]" />
                </div>
                <h2 className="text-3xl font-bold text-white">Our Vision</h2>
              </div>
              <p className="text-lg text-slate-400 leading-relaxed">
                To be the leading technology partner for businesses worldwide—known for
                innovative solutions, exceptional service, and a lasting commitment to
                client success.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <Reveal className="text-center mb-16">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              What We Believe
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 section-fade-line">Our Core Values</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              These principles guide how we plan, build, and work with clients, partners, and
              each other—especially when it matters most.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.1}>
            {values.map((value) => (
              <StaggerItem key={value.title} className="h-full">
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="glass-card p-8 card-hover text-center h-full"
                >
                  <div className="w-16 h-16 rounded-2xl icon-chip flex items-center justify-center mx-auto mb-6 shadow-[0_0_24px_rgba(42,178,242,0.25)] icon-float glow-pulse">
                    <value.icon size={34} className="text-[#2ab2f2]" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">{value.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{value.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Story Section - Timeline */}
      <section className="section-padding">
        <div className="container-custom">
          <Reveal className="text-center mb-14">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Our Journey
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 section-fade-line">Our Story</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              Octazen grew from a simple belief: every business deserves reliable, modern
              technology. Here are the milestones that shaped how we work today.
            </p>
          </Reveal>

          <div className="max-w-6xl mx-auto relative overflow-x-clip">
            {/* Single big logo icon on the left */}
            <img
              src="./timeline.png"
              alt="Timeline Logo"
              className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-[220px] lg:w-[300px] h-[220px] lg:h-[300px] object-contain opacity-80 pointer-events-none max-w-[40vw]"
            />
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/20" />

            <div className="space-y-10 overflow-visible">
              {timeline.map((item, index) => (
                <Reveal
                  key={item.year}
                  direction="up"
                  delay={index * 0.06}
                  className="relative flex md:grid md:grid-cols-2 md:gap-12 overflow-visible"
                >
                  <div className="hidden md:flex md:justify-end">
                    <div className="text-right">
                      <div className="text-[#2ab2f2] font-semibold">{item.year}</div>
                      <div className="text-white text-xl font-bold">{item.title}</div>
                    </div>
                  </div>
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-[#0a1224] ring-4 ring-[#2ab2f2] flex items-center justify-center glow-pulse z-10">
                    <div className="w-2 h-2 rounded-full bg-[#2ab2f2]" />
                  </div>
                  <div className="pl-16 md:pl-0">
                    <div className="md:hidden mb-2">
                      <span className="text-[#2ab2f2] font-semibold mr-2">{item.year}</span>
                      <span className="text-white font-bold">{item.title}</span>
                    </div>
                    <p className="text-slate-400 leading-relaxed glass-card p-5">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <Reveal className="max-w-4xl mx-auto text-center mb-12">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Our Advantage
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 section-fade-line">Why Choose Us</h2>
            <p className="text-lg text-slate-400 leading-relaxed mt-6">
              Octazen is a partner-driven technology company combining technical precision,
              creative vision, and operational excellence—bringing careful planning and hands-on
              commitment to every engagement.
            </p>
            <h3 className="mt-8 font-semibold text-white text-xl">
              Key Reasons to Partner with Us
            </h3>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto" stagger={0.1}>
            {reasons.map((reason) => (
              <StaggerItem key={reason.title} className="h-full">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="glass-card p-6 card-hover flex items-start gap-4 h-full"
                >
                  <div className="w-12 h-12 rounded-xl icon-chip flex items-center justify-center flex-shrink-0 icon-float">
                    <reason.icon size={24} className="text-[#2ab2f2]" />
                  </div>
                  <div>
                    <div className="flex items-start gap-2 mb-2">
                      <CheckCircle size={18} className="text-[#2ab2f2] mt-1 flex-shrink-0" />
                      <h4 className="text-lg font-semibold text-white">{reason.title}</h4>
                    </div>
                    <p className="text-slate-400 leading-relaxed">{reason.description}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Case Studies */}
      <div id="case-studies">
        <CaseStudiesSection showAllDetails={true} />
      </div>

      <CtaBand
        title="Ready to Build Something Great Together?"
        description="Share your idea or challenge with us—we'll listen carefully and help you move forward with the right technology."
        buttonText="Contact Us Today"
        buttonTo="/contact"
        emailNote="contact@octazentechnologies.com"
      />
    </div>
  );
};

export default About;
