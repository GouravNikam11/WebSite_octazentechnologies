import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2, ShoppingCart, Car, Heart,
  DollarSign, Plane, Factory, Leaf, Shield,
  Users, TrendingUp, Trophy, Handshake, Headset, Star, CheckCircle
} from 'lucide-react';
import Tagline from '../components/Tagline';
import CaseStudiesSection from '../components/CaseStudiesSection';
import CtaBand from '../components/CtaBand';
import { Reveal, Stagger, StaggerItem, HeroReveal } from '../components/Reveal';

const Industries: React.FC = () => {
  const industries = [
    {
      icon: Heart,
      title: 'Healthcare',
      description:
        'We build secure, patient-centred technology for clinics and hospitals, covering telemedicine, patient portals, EMR integrations, and operational analytics. We delivered a Healthcare System as a web portal with companion iOS and Android apps, connecting patients, doctors, and administrators in one platform. See our case studies below for how this project came together.',
      solutions: [
        'Telemedicine & Appointment Systems',
        'Patient Portals & EMR/EHR Integrations',
        'e‑Prescription & Billing',
        'Operational Dashboards & Analytics',
      ],
      image: `${process.env.PUBLIC_URL}/healthcare.webp`,
      featured: true,
    },
    {
      icon: Building2,
      title: 'Real Estate',
      description:
        'We create digital platforms that help agencies, developers, and property managers market listings and manage portfolios more effectively. Our solutions combine immersive virtual tours with CRM and analytics tools that keep leads organised and decisions data-driven. The result is a smoother experience for buyers, tenants, and your own teams.',
      solutions: ['Property Management Systems', 'Virtual Tour Platforms', 'CRM Solutions', 'Market Analytics'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop',
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce & Logistics',
      description:
        'We deliver complete commerce solutions, from branded online stores and secure payments to inventory and order management. Our experience also extends to courier and logistics systems, with dispatch, delivery tracking, and customer notifications across web, iOS, and Android. Together these capabilities help you sell, fulfil, and deliver with confidence.',
      solutions: ['Online Store Development', 'Payment Gateway Integration', 'Inventory Management', 'Analytics Dashboard'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    },
    {
      icon: Car,
      title: 'Automotive',
      description:
        'We support dealerships, fleet operators, and service providers with software that streamlines daily operations and strengthens customer relationships. From inventory and service scheduling to live fleet tracking, our tools give you visibility over vehicles, people, and revenue. Customer portals and mobile access keep every interaction fast and transparent.',
      solutions: ['Dealership Management', 'Fleet Tracking Systems', 'Service Scheduling', 'Customer Portals'],
      image: `${process.env.PUBLIC_URL}/automotive.webp`,
    },
    {
      icon: DollarSign,
      title: 'Finance',
      description:
        'We develop secure, compliant fintech solutions for banks, insurers, and investment firms where trust and accuracy are essential. Our platforms handle everything from customer-facing banking apps to back-office policy and portfolio management. Built-in analytics and strong encryption help you manage risk and serve clients better.',
      solutions: ['Banking Applications', 'Insurance Platforms', 'Investment Tools', 'Financial Analytics'],
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop',
    },
    {
      icon: Plane,
      title: 'Travel & Hospitality',
      description:
        'We build technology that makes travel planning and hospitality operations effortless for both guests and staff. Our booking engines, property management systems, and guest service tools improve occupancy and elevate the visitor experience. Travel analytics reveal demand patterns so you can price, promote, and plan smarter.',
      solutions: ['Hotel Management Systems', 'Booking Platforms', 'Guest Services', 'Travel Analytics'],
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop',
    },
    {
      icon: Factory,
      title: 'Manufacturing',
      description:
        'We help manufacturers modernise production with automation, connected equipment, and real-time operational insight. Our systems coordinate supply chains, enforce quality standards, and plan production schedules to reduce waste and downtime. IoT integration brings shop-floor data into dashboards your teams can act on instantly.',
      solutions: ['Supply Chain Management', 'Quality Control Systems', 'Production Planning', 'IoT Integration'],
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
    },
    {
      icon: Leaf,
      title: 'Agriculture',
      description:
        'We bring smart farming technology to growers and agribusinesses so they can produce more with fewer resources. Sensor networks, weather monitoring, and crop management platforms provide the data needed for precise irrigation, planting, and harvesting decisions. Our solutions support sustainable, higher-yield operations at any scale.',
      solutions: ['Crop Management Systems', 'IoT Sensors', 'Weather Monitoring', 'Precision Agriculture'],
      image: `${process.env.PUBLIC_URL}/agreeculture.jpg`,
    },
    {
      icon: Shield,
      title: 'Government',
      description:
        'We design digital services that make public institutions more accessible, efficient, and accountable to citizens. Our citizen portals, document management systems, and mobile service apps reduce paperwork and waiting times. Security and data protection are central to every build, helping agencies meet strict regulatory expectations.',
      solutions: ['Citizen Portals', 'Document Management', 'Public Service Apps', 'Security Systems'],
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop',
    },
  ];

  const stats = [
    { number: '5+', label: 'Industries Served', icon: Trophy },
    { number: '25+', label: 'Projects Delivered', icon: Handshake },
    { number: '95%', label: 'Client Satisfaction', icon: Star },
    { number: '24/7', label: 'Support Available', icon: Headset },
  ];

  const approach = [
    {
      icon: Users,
      title: 'Industry Expertise',
      description:
        'Our team understands the workflows, terminology, and regulations of the sectors we serve. We invest time in learning how your industry operates, so recommendations are practical and aligned with real-world constraints. This knowledge shortens discovery and prevents costly misunderstandings later.',
    },
    {
      icon: TrendingUp,
      title: 'Proven Results',
      description:
        'We have delivered healthcare, logistics, and business platforms that run across web, iOS, and Android. Every project is measured against clear business outcomes, such as faster operations, better user adoption, and lower costs. Our case studies show how these results translate into lasting value for clients.',
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description:
        'We build with encryption, role-based access, and audit trails from day one, particularly for sensitive healthcare and financial data. Solutions are designed to satisfy industry-specific security standards and regulatory requirements. Regular reviews and updates keep your systems protected as threats and rules evolve.',
    },
  ];

  return (
    <div className="min-h-screen pt-14 md:pt-20 bg-[#050816]">
      {/* Hero Section with background video */}
      <section className="relative min-h-[52vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden bg-[#050816]">
        <video
          className="absolute inset-0 z-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          src={`${process.env.PUBLIC_URL}/industry.mp4`}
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
                Industries We <span className="text-[#76d3ff]">Serve</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.24}>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                We have extensive experience across diverse industries, delivering tailored
                technology solutions that drive growth and innovation. From healthcare and
                logistics to finance and agriculture, we combine domain understanding with modern
                engineering to solve the challenges unique to your sector. Our work spans web
                portals and mobile apps for iOS and Android, built to perform in the real world.
              </p>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="pt-10 md:pt-12 pb-0">
        <div className="container-custom">
          <Reveal className="text-center mb-10 max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 section-fade-line">
              Trusted Across <span className="text-[#76d3ff]">Sectors</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mt-6">
              Our numbers reflect a steady commitment to delivery and client success. Each
              project strengthens our understanding of what works in practice, and that
              experience carries into every new engagement, whatever your industry or scale.
            </p>
          </Reveal>
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-8" stagger={0.1}>
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group text-center rounded-xl p-6 transition-all duration-300 hover:bg-white/5 hover:shadow-[0_8px_30px_rgba(42,178,242,0.12)]"
                >
                  <div className="mx-auto mb-4 w-20 h-20 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 icon-float">
                    <stat.icon size={44} className="text-[#2ab2f2] transition-colors duration-300 group-hover:text-[#76d3ff]" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-[#2ab2f2] mb-2 transition-colors duration-300 group-hover:text-[#76d3ff]">
                    {stat.number}
                  </div>
                  <div className="text-slate-400 transition-colors duration-300 group-hover:text-slate-200">{stat.label}</div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <Reveal className="text-center mb-14">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Sectors
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">
              Solutions Tailored to <span className="text-[#76d3ff]">Your Industry</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              Every industry has its own processes, regulations, and customer expectations.
              Explore how we apply technology to the challenges and opportunities in each one.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" stagger={0.05}>
            {industries.map((industry) => (
              <StaggerItem key={industry.title} className="h-full">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className={`glass-card overflow-hidden h-full bg-[#0a1224] ${
                  industry.featured ? 'ring-1 ring-[#2ab2f2]/50' : ''
                }`}
              >
                <div className="relative h-40 md:h-48 overflow-hidden bg-[#0a1224]">
                  <img
                    src={industry.image}
                    alt={industry.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-black/30 to-black/20"></div>
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 rounded-lg icon-chip backdrop-blur-md flex items-center justify-center">
                      <industry.icon size={24} className="text-[#76d3ff]" />
                    </div>
                  </div>
                  {industry.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex text-xs font-medium px-3 py-1 rounded-full bg-[#2ab2f2]/20 text-[#76d3ff] border border-[#2ab2f2]/30">
                        Delivered Project
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3">
                    {industry.title}
                  </h3>
                  <p className="text-slate-400 mb-4 leading-relaxed">
                    {industry.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-white text-sm">Key Solutions:</h4>
                    <ul className="space-y-2">
                      {industry.solutions.map((solution, solutionIndex) => (
                        <li key={solutionIndex} className="text-sm text-slate-300 flex items-center">
                          <CheckCircle size={16} className="text-[#2ab2f2] mr-2 flex-shrink-0" />
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <Reveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 section-fade-line">
              Why Choose Octazen for Your <span className="text-[#76d3ff]">Industry?</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              Deep industry knowledge combined with technical expertise ensures solutions that
              truly understand your business challenges. We also bring experience with courier
              and logistics systems, so if your business depends on moving people, goods, or
              information, we can build the tracking, dispatch, and delivery tools you need
              across web, iOS, and Android.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8" stagger={0.12}>
            {approach.map((item) => (
              <StaggerItem key={item.title}>
                <motion.div whileHover={{ y: -8 }} className="glass-card p-8 text-center h-full">
                  <div className="w-16 h-16 icon-chip rounded-xl flex items-center justify-center mx-auto mb-6 glow-pulse">
                    <item.icon size={32} className="text-[#2ab2f2]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {item.description}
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
        title="Ready to Transform Your Industry?"
        description="Let's discuss how our industry-specific solutions can help your business achieve its digital transformation goals."
        secondaryText="Tell us about your challenges and we will propose a clear, practical path from idea to launch."
        buttonText="Start Your Project"
        buttonTo="/contact"
        emailNote="contact@octazentechnologies.com"
      />
    </div>
  );
};

export default Industries;
