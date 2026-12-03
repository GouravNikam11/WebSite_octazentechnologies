import React from 'react';
import { motion } from 'framer-motion';
import {
  Users, Heart, Award, Zap, ArrowRight, Lightbulb, BookOpen, Scale,
  CheckCircle, MapPin, Briefcase, Laptop, GraduationCap,
  Clock, Activity, PartyPopper, Monitor, Gift,
} from 'lucide-react';
import Tagline from '../components/Tagline';
import CtaBand from '../components/CtaBand';
import { Reveal, Stagger, StaggerItem, HeroReveal } from '../components/Reveal';

const RupeeIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 18,
  className,
}) => (
  <span
    className={className}
    style={{
      fontSize: size,
      lineHeight: 1,
      fontWeight: 700,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
    aria-hidden
  >
    ₹
  </span>
);

const Careers: React.FC = () => {
  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description:
        'Health insurance and wellness programs that support you and your family—so you can bring your best energy to work.',
    },
    {
      icon: Award,
      title: 'Professional Growth',
      description:
        'Continuous learning and clear career paths—take on new tech, lead features, and grow as your skills expand.',
    },
    {
      icon: Users,
      title: 'Great Team',
      description:
        'Work with talented people who share knowledge freely, review with care, and celebrate wins together.',
    },
    {
      icon: Zap,
      title: 'Flexible Work',
      description:
        'Remote options and flexible schedules—we trust you to manage your time, communicate clearly, and deliver.',
    },
  ];

  const culture = [
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'Question assumptions, propose better approaches, and experiment with new ideas.',
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description: 'Training, hands-on projects, and knowledge sharing keep you ahead of the curve.',
    },
    {
      icon: Scale,
      title: 'Work-Life Balance',
      description: 'Sustainable pace and respect for personal time—focused work without burnout.',
    },
  ];

  const offers = [
    { icon: RupeeIcon, text: 'Competitive salary and benefits package' },
    { icon: Laptop, text: 'Remote work opportunities' },
    { icon: GraduationCap, text: 'Professional development budget' },
    { icon: Clock, text: 'Flexible working hours' },
    { icon: Activity, text: 'Health and wellness programs' },
    { icon: PartyPopper, text: 'Team building activities' },
    { icon: Monitor, text: 'Modern tools and equipment' },
    { icon: Gift, text: 'Performance rewards and recognition' },
  ];

  const openPositions = [
    {
      title: 'Mobile App Developer',
      type: 'Full-time',
      location: 'Hybrid · Pune / Kolhapur',
      department: 'Engineering',
      description:
        'Build Android/iOS apps with React Native or Flutter. Collaborate with design and backend to ship performant, user-centric experiences. Bonus: CI/CD, store releases, and REST/GraphQL.',
      about:
        'Own features from planning through release—work with product and design, contribute to architecture, and see your work on real devices.',
      responsibilities: [
        'Develop new features and optimize existing mobile apps',
        'Integrate APIs, analytics, and push notifications',
        'Write clean, testable code and participate in code reviews',
      ],
      requirements: [
        '1–3 years experience with React Native or Flutter',
        'Strong JavaScript/TypeScript or Dart fundamentals',
        'Knowledge of native build tools (Xcode/Android Studio)',
      ],
    },
    {
      title: 'Software Support',
      type: 'Full-time',
      location: 'On-site/Remote · India',
      department: 'Customer Success',
      description:
        'First-line support for web and mobile products—troubleshoot issues, document bugs, and coordinate with engineering for timely resolutions.',
      about:
        'Be the reliable voice clients turn to. Ideal if you enjoy solving problems, explaining tech clearly, and growing toward QA or engineering.',
      responsibilities: [
        'Handle tickets, triage issues, and maintain knowledge base',
        'Perform basic configuration, testing, and data checks',
        'Collaborate with engineers to escalate technical problems',
      ],
      requirements: [
        '0–2 years in software/application support or QA',
        'Clear written and verbal communication',
        'Familiarity with logs, APIs, and ticketing tools (Jira/Zendesk)',
      ],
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
          src="./careers.mp4"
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
                Join Our <span className="text-[#76d3ff]">Team</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.24}>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                Join a team passionate about technology—build AI &amp; ML, SaaS, and software
                solutions with real ownership in a supportive, growth-focused environment.
              </p>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="section-padding">
        <div className="container-custom">
          <Reveal className="text-center mb-14">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Open Roles
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">Current Openings</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              We're hiring people who love building great products and supporting customers.
              If a role fits, apply by email—tell us about yourself and we'll get back to you.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-8" stagger={0.12}>
            {openPositions.map((role) => (
              <StaggerItem key={role.title} className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="glass-card p-7 md:p-8 flex flex-col h-full"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl icon-chip flex items-center justify-center flex-shrink-0 icon-float">
                    <Briefcase size={24} className="text-[#2ab2f2]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{role.title}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-[#2ab2f2]/15 text-[#76d3ff] border border-[#2ab2f2]/30">
                        {role.type}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                        {role.department}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                        <MapPin size={12} />
                        {role.location}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-slate-400 mt-5 leading-relaxed">{role.description}</p>
                <p className="text-slate-400 mt-3 leading-relaxed">{role.about}</p>

                <div className="mt-6">
                  <h4 className="font-semibold text-white mb-2">Responsibilities</h4>
                  <ul className="space-y-2">
                    {role.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-slate-400">
                        <CheckCircle size={16} className="text-[#2ab2f2] mt-1 flex-shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold text-white mb-2">Requirements</h4>
                  <ul className="space-y-2">
                    {role.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-slate-400">
                        <CheckCircle size={16} className="text-[#2ab2f2] mt-1 flex-shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6">
                  <motion.a
                    href={`mailto:careers@octazentechnologies.com?subject=Application%20-%20${encodeURIComponent(role.title)}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center space-x-2 btn-primary"
                  >
                    <ArrowRight size={18} />
                    <span>Apply Now</span>
                  </motion.a>
                </div>
              </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <Reveal className="text-center mb-16">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Life at Octazen
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 section-fade-line">Why Work With Us?</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              A supportive place to grow your skills, work on exciting projects, and make a
              real impact—where your ideas help shape what we build.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <StaggerItem key={benefit.title} className="h-full">
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="glass-card p-8 card-hover text-center h-full"
                >
                  <div className="w-16 h-16 rounded-2xl icon-chip flex items-center justify-center mx-auto mb-6 shadow-[0_0_24px_rgba(42,178,242,0.25)] icon-float">
                    <benefit.icon size={34} className="text-[#2ab2f2]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{benefit.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Culture Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <Reveal direction="left" className="h-full">
              <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                Our Culture
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                How We Work Together
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                How we decide, support each other, and treat clients—so curious people do their best work.
              </p>
              <Stagger className="space-y-5" delay={0.1}>
                {culture.map((item) => (
                  <StaggerItem key={item.title}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                      className="glass-card p-6 flex items-start gap-4"
                    >
                      <div className="w-12 h-12 rounded-xl icon-chip flex items-center justify-center flex-shrink-0 icon-float">
                        <item.icon size={24} className="text-[#2ab2f2]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{item.title}</h3>
                        <p className="text-slate-400 leading-relaxed">{item.description}</p>
                      </div>
                    </motion.div>
                  </StaggerItem>
                ))}
              </Stagger>
            </Reveal>

            <Reveal direction="right" delay={0.2} className="relative h-full">
              <div
                className="rounded-2xl p-8 md:p-10 text-white border border-white/10 shadow-[0_0_40px_rgba(42,178,242,0.2)] h-full flex flex-col"
                style={{
                  background: 'linear-gradient(135deg, #2ab2f2 0%, #246a9b 50%, #1f4e79 100%)',
                }}
              >
                <h3 className="text-2xl font-bold mb-3">What We Offer</h3>
                <p className="text-white/90 leading-relaxed mb-6">
                  Feel valued, supported, and excited to grow—here's what to expect when you join.
                </p>
                <Stagger className="space-y-4 flex-1" delay={0.3} stagger={0.07}>
                  {offers.map((offer) => (
                    <StaggerItem key={offer.text} className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
                        <offer.icon size={18} className="text-white" />
                      </div>
                      <span>{offer.text}</span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Don't See the Right Position?"
        description="We're always looking for talented people. Send your resume and let's discuss how you can contribute."
        buttonText="Send Your Resume"
        buttonHref="mailto:careers@octazentechnologies.com?subject=Resume Submission"
        buttonIcon="mail"
        emailNote="careers@octazentechnologies.com"
      />
    </div>
  );
};

export default Careers;
