import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Smartphone, Database, Cloud, Shield, Zap, Trophy, Handshake, Headset, Star } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Home: React.FC = () => {
  // Rotating typewriter for subheading paragraph
  const subMessages = useMemo(() => [
    'We are a leading technology company specializing in custom software development, mobile applications & IT solutions.',
    'From concept to deployment, we deliver secure, scalable, and high‑performance products tailored to your business.'
  ], []);
  const [subIdx, setSubIdx] = useState(0);
  const [typedSubText, setTypedSubText] = useState('');
  const [subDeleting, setSubDeleting] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  useEffect(() => {
    const current = subMessages[subIdx];
    const typingDelay = subDeleting ? 18 : 24; // faster on delete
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
      icon: Code,
      title: 'Custom Development',
      description: 'Tailored software solutions built to meet your specific business needs.',
      color: 'bg-blue-500',
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      color: 'bg-green-500',
    },
    {
      icon: Database,
      title: 'Data Solutions',
      description: 'Database design, optimization, and data analytics services.',
      color: 'bg-purple-500',
    },
    {
      icon: Cloud,
      title: 'Cloud Services',
      description: 'Cloud infrastructure, migration, and managed services.',
      color: 'bg-orange-500',
    },
    {
      icon: Shield,
      title: 'Cyber Security',
      description: 'Comprehensive security solutions to protect your digital assets.',
      color: 'bg-red-500',
    },
    {
      icon: Zap,
      title: 'AI & ML',
      description: 'Artificial intelligence and machine learning solutions.',
      color: 'bg-octazen-600',
    },
  ];

  const stats = [
    { number: '25+', label: 'Projects Completed', icon: Trophy },
    { number: '13+', label: 'Happy Clients', icon: Handshake },
    { number: '24/7', label: 'Support Available', icon: Headset },
    { number: '99%', label: 'Client Satisfaction', icon: Star },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden mt-4">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          src="/slidervideo.mp4"
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
        {/* Color gradient tint for visual depth */}
        <div className="absolute inset-0 bg-gradient-to-tr from-octazen-800/40 via-transparent to-transparent mix-blend-multiply" />
        <div className="container-custom relative z-10 mt-4">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-relaxed drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)]"
            >
              Transforming Ideas Into
               <span className="block mt-4" style={{ color: '#76d3ff' }}>
                <span className="typing ml-0" style={{ color: '#76d3ff' }}>
                  {"Digital Reality".split("").map((ch, i) => (
                    <span
                      key={i}
                      className="dot inline-block"
                      style={{ animationDelay: `${i * 0.08}s` }}
                    >
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </span>
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            >
              {typedSubText}
              {typedSubText.length < subMessages[subIdx].length && (
                <span className="caret ml-0.5" />
              )}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary flex items-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link to="/services">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <span>Our Services</span>
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          {/* Context heading before stats cards */}
          <div className="mb-8">
            <p
              className="text-base md:text-lg text-gray-700 max-w-4xl mx-auto leading-8"
              style={{ textAlign: 'justify' }}
            >
              <span className="font-semibold" style={{ color: '#246a9b' }}>Octazen Technologies</span> is a fast-growing and forward-thinking IT Startup specializing in custom Mobile and Web development. Founded in 2024 by seasoned industry professionals, our mission is to <span className="font-semibold" style={{ color: '#246a9b' }}>create innovative, scalable, and user-focused software solutions</span> that help businesses thrive in the digital era.
            </p>
            <p
              className="text-base md:text-lg text-gray-700 max-w-4xl mx-auto leading-8 mt-4"
              style={{ textAlign: 'justify' }}
            >
              We believe in designing solutions that bridge the gap between technology and human experience. Our core philosophy revolves around <span className="font-semibold" style={{ color: '#246a9b' }}>understanding business challenges, identifying opportunities, and developing impactful digital products</span> that deliver measurable success.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group text-center rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-[#f4f8fb] hover:shadow-md"
              >
                <div className={`mx-auto mb-4 w-20 h-20 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110` }>
                  <stat.icon size={44} className="text-[#1f4e79] transition-colors duration-300 group-hover:text-[#246a9b]" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-octazen-800 mb-2 transition-colors duration-300 group-hover:text-[#246a9b]">
                  {stat.number}
                </div>
                <div className="text-gray-600 transition-colors duration-300 group-hover:text-gray-800">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Key Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive technology solutions to help your business grow and succeed in the digital age.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-md overflow-hidden bg-cover bg-center"
                style={{ backgroundImage: "url('/crdback1.avif')" }}
              >
                <div className="absolute inset-0 bg-white/40 group-hover:bg-white/25 transition-colors duration-300" />
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-xl bg-[#e9f2fa] ring-1 ring-[#c9e0f5] flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-[#d9ecfb]`}>
                    <service.icon size={40} className="text-[#246a9b] transition-colors duration-300 group-hover:text-[#1f4e79]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#246a9b] mb-4 transition-colors duration-300 group-hover:text-[#1f4e79]">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-16 relative"
        style={{
          backgroundImage: "url('/c2a.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-black/75" />
        <div className="container-custom relative">
          <div className="text-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ color: '#76d3ff' }}
            >
              Ready to Start Your Project?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto"
            >
              Let's discuss how we can help transform your business with innovative technology solutions.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-octazen-800 font-medium py-3 px-8 rounded-lg hover:bg-gray-50 transition-colors duration-300"
                >
                  Contact Us Today
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 