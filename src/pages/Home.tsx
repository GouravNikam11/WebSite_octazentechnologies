import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Code, Cloud, Shield,
  Trophy, Handshake, Headset, Star, Search, Lightbulb, Rocket,
  TrendingUp, Heart, Building2, ShoppingCart, Car, GraduationCap,
  Factory, Leaf, Brain, Briefcase, Megaphone
} from 'lucide-react';
import Tagline from '../components/Tagline';
import CaseStudiesSection from '../components/CaseStudiesSection';
import CtaBand from '../components/CtaBand';
import { Reveal, Stagger, StaggerItem } from '../components/Reveal';

const homeWorkflow = [
  { step: '01', title: 'Discover', description: 'Understand goals, users, and challenges.', icon: Search },
  { step: '02', title: 'Strategize', description: 'Define roadmap, architecture, and UX.', icon: Lightbulb },
  { step: '03', title: 'Develop', description: 'Build secure, scalable product features.', icon: Code },
  { step: '04', title: 'Launch', description: 'Deploy, test, and go live with confidence.', icon: Rocket },
  { step: '05', title: 'Grow', description: 'Optimize, support, and scale continuously.', icon: TrendingUp },
];

const techStack = [
  { name: 'AI / ML', logo: './aiml.png' },
  { name: 'React', logo: './react.jpg' },
  { name: '.NET', logo: './dotnet.jpg' },
  { name: 'Node.js', logo: './nodejs.jpg' },
  { name: 'Azure', logo: './azure.png' },
  { name: 'AWS', logo: './aws.jpg' },
];

const Home: React.FC = () => {
  const subMessages = useMemo(() => [
    'We specialize in AI & ML, SaaS, Software Development, Business Consultancy and Digital Marketing.',
    'From strategy to delivery, we build scalable products and growth systems tailored to your business.'
  ], []);
  const [subIdx, setSubIdx] = useState(0);
  const [typedSubText, setTypedSubText] = useState('');
  const [subDeleting, setSubDeleting] = useState(false);

  useEffect(() => {
    const current = subMessages[subIdx];
    const typingDelay = subDeleting ? 18 : 24;
    const variance = Math.random() * 30;
    const holdAtFull = 1200;
    const holdAtEmpty = 400;
    let timer: number | undefined;

    if (!subDeleting && typedSubText.length < current.length) {
      timer = window.setTimeout(() => {
        setTypedSubText(current.slice(0, typedSubText.length + 1));
      }, typingDelay + variance);
    } else if (!subDeleting && typedSubText.length === current.length) {
      timer = window.setTimeout(() => setSubDeleting(true), holdAtFull);
    } else if (subDeleting && typedSubText.length > 0) {
      timer = window.setTimeout(() => {
        setTypedSubText(current.slice(0, typedSubText.length - 1));
      }, typingDelay);
    } else if (subDeleting && typedSubText.length === 0) {
      timer = window.setTimeout(() => {
        setSubDeleting(false);
        setSubIdx((prev) => (prev + 1) % subMessages.length);
      }, holdAtEmpty);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [typedSubText, subDeleting, subIdx, subMessages]);

  const services = [
    {
      icon: Brain,
      title: 'AI & ML Solutions',
      description: 'Intelligent automation, predictive insights, and AI-powered product features that create real business impact.',
      link: '/services',
    },
    {
      icon: Cloud,
      title: 'SaaS',
      description: 'Scalable SaaS platforms for web and mobile, designed for multi-user growth, subscriptions, and reliable cloud delivery.',
      link: '/services',
    },
    {
      icon: Code,
      title: 'Software Development',
      description: 'Custom web and mobile software engineered around your workflows, from MVP to production-ready systems.',
      link: '/services',
    },
    {
      icon: Briefcase,
      title: 'Business Consultancy',
      description: 'Practical guidance on digital strategy, process improvement, and technology decisions that support growth.',
      link: '/services',
    },
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      description: 'Performance-focused campaigns and content strategies that strengthen brand visibility and customer engagement.',
      link: '/services',
    },
  ];

  const stats = [
    { number: '02+', label: 'Projects Completed', icon: Trophy },
    { number: '02+', label: 'Happy Clients', icon: Handshake },
    { number: '24/7', label: 'Support Available', icon: Headset },
    { number: '95%', label: 'Client Satisfaction', icon: Star },
  ];

  const industries = [
    { icon: Heart, label: 'Healthcare' },
    { icon: Building2, label: 'Real Estate' },
    { icon: ShoppingCart, label: 'E-commerce' },
    { icon: Car, label: 'Automotive' },
    { icon: GraduationCap, label: 'Education' },
    { icon: Factory, label: 'Manufacturing' },
    { icon: Leaf, label: 'Agriculture' },
    { icon: Shield, label: 'Government' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050816]">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          src="./slidervideo.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050816]/80 via-black/65 to-[#050816]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(42,178,242,0.18),_transparent_55%)]" />

        <div className="container-custom relative z-10 pt-24 pb-16">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="flex justify-center mb-7"
            >
              <Tagline />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 36, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Transforming Ideas Into
              <span className="block mt-3 text-[#76d3ff]">
                <span className="typing">
                  {"Digital Reality".split('').map((ch, i) => (
                    <span key={i} className="dot inline-block" style={{ animationDelay: `${i * 0.08}s` }}>
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-lg md:text-xl text-slate-200 mb-9 max-w-3xl mx-auto leading-relaxed min-h-[3.5rem]"
            >
              {typedSubText}
              {typedSubText.length < subMessages[subIdx].length && <span className="caret ml-0.5" />}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link to="/about">
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="btn-primary flex items-center space-x-2">
                  <span>Get Started</span>
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
              <Link to="/services">
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="btn-secondary flex items-center space-x-2">
                  <span>Our Services</span>
                  <ArrowRight size={18} />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro + Stats */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(42,178,242,0.12),_transparent_55%)]" />
          <div className="absolute -left-24 top-1/3 w-72 h-72 rounded-full bg-[#2ab2f2]/10 blur-3xl" />
          <div className="absolute -right-16 bottom-10 w-80 h-80 rounded-full bg-[#246a9b]/20 blur-3xl" />
        </div>

        <div className="container-custom relative">
          <Reveal className="mb-12 md:mb-14 max-w-5xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-7 md:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#76d3ff] via-[#2ab2f2] to-[#1f4e79]" />
              <div className="absolute -top-20 right-0 w-56 h-56 rounded-full bg-[#2ab2f2]/10 blur-3xl pointer-events-none" />

              <p className="text-[#2ab2f2] text-xs md:text-sm font-semibold tracking-[0.22em] uppercase mb-4">
                Company Overview
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-5 leading-snug">
                Building digital products that help businesses{' '}
                <span className="text-[#76d3ff]">move faster</span>
              </h2>
              <p className="text-base md:text-lg text-slate-400 leading-8">
                <span className="font-semibold text-[#2ab2f2]">Octazen Technologies</span> is a fast-growing and forward-thinking IT startup specializing in AI &amp; ML, SaaS, Software Development, Business Consultancy and Digital Marketing. Founded in 2024 by seasoned industry professionals, our mission is to <span className="font-semibold text-[#2ab2f2]">create innovative, scalable, and user-focused digital solutions</span> that help businesses thrive in the digital era.
              </p>
              <p className="text-base md:text-lg text-slate-400 leading-8 mt-4">
                We believe in designing solutions that bridge the gap between technology and human experience. Our core philosophy revolves around <span className="font-semibold text-[#2ab2f2]">understanding business challenges, identifying opportunities, and developing impactful digital products</span> that deliver measurable success.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="text-center mb-8">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Impact Snapshot</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white section-fade-line">Results that speak for us</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mt-6">
              A snapshot of the outcomes and trust we build with every engagement.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5" stagger={0.1}>
            {stats.map((stat, index) => (
              <StaggerItem key={stat.label}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-5 md:p-6 text-center group"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at top, rgba(42,178,242,0.18), transparent 65%)',
                    }}
                  />
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-[#76d3ff] to-transparent opacity-70" />

                  <div className="relative mx-auto mb-4 w-12 h-12 md:w-14 md:h-14 rounded-xl icon-chip flex items-center justify-center group-hover:scale-110 transition-transform glow-pulse">
                    <stat.icon size={24} className="text-[#2ab2f2]" />
                  </div>
                  <motion.div
                    className="relative text-3xl md:text-4xl font-bold text-white mb-1 tracking-tight"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + index * 0.05, duration: 0.45 }}
                    viewport={{ once: true }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="relative text-xs md:text-sm text-slate-400 font-medium tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Core Solutions */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">What We Deliver</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">Our Core Solutions</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Comprehensive technology solutions designed to help your business grow and succeed in the digital age.
            </p>
          </motion.div>

          <Stagger className="flex flex-wrap justify-center gap-6" stagger={0.09}>
            {services.map((service) => (
              <StaggerItem
                key={service.title}
                className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="glass-card p-7 group h-full"
                >
                  <div className="w-14 h-14 rounded-2xl icon-chip flex items-center justify-center mb-5 shadow-[0_0_24px_rgba(42,178,242,0.25)] group-hover:shadow-[0_0_32px_rgba(42,178,242,0.4)] transition-shadow icon-float">
                    <service.icon size={28} className="text-[#2ab2f2]" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-[#2ab2f2] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-5">{service.description}</p>
                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-2 text-[#2ab2f2] text-sm font-medium hover:gap-3 transition-all"
                  >
                    Explore {service.title}
                    <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <Reveal className="text-center mb-12">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Industries</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">Why Choose Octazen?</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mt-6">
              Deep domain experience across sectors, with solutions tailored to real business challenges.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto" stagger={0.05}>
            {industries.map((item) => (
              <StaggerItem key={item.label}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.04 }}
                  className="glass-card px-4 py-7 md:py-8 text-center group h-full min-h-[7.5rem] md:min-h-[8.5rem] flex flex-col items-center justify-center"
                >
                  <div className="mx-auto mb-3 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#2ab2f2]/15 transition-colors">
                    <item.icon size={24} className="text-white group-hover:text-[#2ab2f2] transition-colors" />
                  </div>
                  <div className="text-xs text-slate-300 font-medium">{item.label}</div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.15} className="text-center mt-8">
            <Link to="/industries" className="inline-flex items-center gap-2 text-[#2ab2f2] font-medium hover:gap-3 transition-all">
              View all industries <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <Reveal className="text-center mb-14">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">How We Work</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">Our Process</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mt-6">
              A clear, collaborative path from idea to launch and continuous growth.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative" stagger={0.1}>
            {homeWorkflow.map((item) => (
              <StaggerItem key={item.title} className="relative text-center">
                <motion.div whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-gradient-to-br from-[#2ab2f2] to-[#1f4e79] flex items-center justify-center shadow-[0_0_28px_rgba(42,178,242,0.35)] glow-pulse">
                    <item.icon size={26} className="text-white" />
                  </div>
                  <div className="text-xs font-semibold text-[#2ab2f2] mb-2">{item.step}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <Reveal className="text-center mb-12">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">Technology Stack</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mt-6">
              Modern, proven technologies to build reliable and future-ready products.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" stagger={0.06}>
            {techStack.map((tech) => (
              <StaggerItem key={tech.name}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.04 }}
                  className="rounded-2xl bg-[#0a1224] border border-white/10 p-5 text-center group h-full transition-colors hover:border-[#2ab2f2]/35"
                >
                  <div className="mx-auto mb-3 w-16 h-16 rounded-xl bg-[#0a1224] flex items-center justify-center icon-float overflow-hidden">
                    <img
                      src={tech.logo}
                      alt={`${tech.name} logo`}
                      className="w-full h-full object-contain rounded-xl"
                    />
                  </div>
                  <div className="text-sm font-semibold text-white group-hover:text-[#2ab2f2] transition-colors">
                    {tech.name}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.15} className="text-center mt-8">
            <Link to="/technologies" className="inline-flex items-center gap-2 text-[#2ab2f2] font-medium hover:gap-3 transition-all">
              Explore full technology stack <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <CaseStudiesSection
        showAllDetails={false}
        heading="Projects & Case Studies"
        subheading="We successfully delivered a Healthcare System (web portal with iOS and Android apps) and a Courier ERP System (web portal and PWA)-built for real operations, real users, and measurable outcomes."
      />

      <CtaBand
        title="Ready to Start Your Project?"
        description="Let's discuss how we can help transform your business with innovative technology solutions."
        buttonText="Contact Us Today"
        buttonTo="/contact"
        emailNote="contact@octazentechnologies.com"
      />
    </div>
  );
};

export default Home;
