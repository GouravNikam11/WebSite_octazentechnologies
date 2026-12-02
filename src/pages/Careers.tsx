import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail, Users, Heart, Award, Zap, ArrowRight, Lightbulb, BookOpen, Scale,
  CheckCircle, MapPin, Briefcase,
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Tagline from '../components/Tagline';
import CtaBand from '../components/CtaBand';
import { Reveal, Stagger, StaggerItem, HeroReveal } from '../components/Reveal';

const Careers: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description:
        'Your well-being matters to us. We offer comprehensive health insurance and wellness programs so you and your family can feel supported, and so you can bring your best energy to the work you love.',
    },
    {
      icon: Award,
      title: 'Professional Growth',
      description:
        'We provide continuous learning opportunities and clear paths for career development. Take on new technologies, lead meaningful features, and grow your responsibilities as your skills and confidence expand.',
    },
    {
      icon: Users,
      title: 'Great Team',
      description:
        'Work alongside talented, passionate professionals who share knowledge freely, review each other\'s work with care, and celebrate wins together. Collaboration and mutual respect are part of everyday life here.',
    },
    {
      icon: Zap,
      title: 'Flexible Work',
      description:
        'We offer remote work options and flexible schedules because great work does not depend on a desk. We trust our people to manage their time, communicate clearly, and deliver results.',
    },
  ];

  const culture = [
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description:
        'We encourage creative thinking and innovative solutions to complex problems. Every team member is invited to question assumptions, propose better approaches, and experiment with new ideas, because some of our best solutions have come from unexpected suggestions.',
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description:
        'We invest in your growth with training, conferences, and learning opportunities. Technology moves fast, and we want you to stay ahead of it through hands-on projects, knowledge sharing sessions, and the time to explore new tools.',
    },
    {
      icon: Scale,
      title: 'Work-Life Balance',
      description:
        'We believe in maintaining a healthy balance between work and personal life. Sustainable pace, realistic deadlines, and respect for personal time help us do focused, high-quality work without burning out.',
    },
  ];

  const offers = [
    'Competitive salary and benefits package',
    'Remote work opportunities',
    'Professional development budget',
    'Flexible working hours',
    'Health and wellness programs',
    'Team building activities',
  ];

  const openPositions = [
    {
      title: 'Mobile App Developer',
      type: 'Full-time',
      location: 'Hybrid · Pune / Kolhapur',
      department: 'Engineering',
      description:
        'Build high-quality Android/iOS apps using React Native or Flutter. Collaborate with designers and backend engineers to deliver performant, pixel-perfect, and user-centric mobile experiences. Bonus: Experience with CI/CD, Play Store/App Store releases, and REST/GraphQL.',
      about:
        'You will join our engineering team and take ownership of features from planning through release. Expect to work closely with product and design, contribute to architectural decisions, and see your work used by real people on real devices.',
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
        'Provide first-line support for web and mobile products. Troubleshoot user issues, document bugs, and coordinate with engineering for timely resolutions. Ensure excellent client communication and satisfaction.',
      about:
        'You will be the friendly, reliable voice our clients turn to when they need help. This role is a great fit if you enjoy solving problems, explaining technical topics clearly, and want a path into QA, engineering, or customer success leadership.',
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
                Be part of a team that's passionate about technology and committed to delivering
                exceptional solutions for our clients. At Octazen you will contribute to AI &amp; ML
                solutions, SaaS products, software development, and growth initiatives—with real
                ownership of your work in a supportive, growth-focused environment.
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
              We're hiring passionate people who love building great products and supporting
              customers. Each role below includes a clear picture of what you will do day to day
              and the experience that will help you succeed. If a role sounds like a match,
              apply directly by email and tell us a little about yourself, and we will get back
              to you.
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

                <p className="text-slate-300 mt-5 leading-relaxed">{role.description}</p>
                <p className="text-slate-400 mt-3 leading-relaxed">{role.about}</p>

                <div className="mt-6">
                  <h4 className="font-semibold text-white mb-2">Responsibilities</h4>
                  <ul className="space-y-2">
                    {role.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-slate-300">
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
                      <li key={r} className="flex items-start gap-2 text-slate-300">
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
              We offer a supportive environment where you can grow your skills, work on exciting
              projects, and make a real impact. As a growing company, every person here has a
              voice, and your ideas can shape the products we build and the way we work.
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <Reveal direction="left">
              <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                Our Culture
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                How We Work Together
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                Culture is more than perks. It is how we make decisions, support one another, and
                treat our clients. We aim to build a place where curious, kind, and capable
                people can do the best work of their careers without losing sight of life
                outside the office.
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
                        <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                        <p className="text-slate-400 leading-relaxed">{item.description}</p>
                      </div>
                    </motion.div>
                  </StaggerItem>
                ))}
              </Stagger>
            </Reveal>

            <Reveal direction="right" delay={0.2} className="relative">
              <div
                className="rounded-2xl p-8 md:p-10 text-white border border-white/10 shadow-[0_0_40px_rgba(42,178,242,0.2)]"
                style={{
                  background: 'linear-gradient(135deg, #2ab2f2 0%, #246a9b 50%, #1f4e79 100%)',
                }}
              >
                <h3 className="text-2xl font-bold mb-3">What We Offer</h3>
                <p className="text-white/90 leading-relaxed mb-6">
                  We want you to feel valued, supported, and excited to grow with us. Here is
                  what you can expect when you join the Octazen team.
                </p>
                <Stagger className="space-y-4" delay={0.3} stagger={0.07}>
                  {offers.map((offer) => (
                    <StaggerItem key={offer} className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-white rounded-full flex-shrink-0" />
                      <span>{offer}</span>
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
        description="We're always looking for talented individuals to join our team. Send us your resume and let's discuss how you can contribute to our success."
        secondaryText="Share a short introduction, the kind of work you enjoy most, and any projects or links that show what you can do. We read every message, and we will reach out when a role that fits your skills and interests opens up."
        buttonText="Send Your Resume"
        buttonHref="mailto:careers@octazentechnologies.com?subject=Resume Submission"
        buttonIcon="mail"
        emailNote="careers@octazentechnologies.com"
      />
    </div>
  );
};

export default Careers;
