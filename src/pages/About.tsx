import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, Award, Zap } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'We are passionate about technology and its power to transform businesses.',
      color: 'bg-red-500',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and building strong partnerships.',
      color: 'bg-blue-500',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, from code quality to client service.',
      color: 'bg-yellow-500',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We constantly explore new technologies and creative solutions.',
      color: 'bg-purple-500',
    },
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'David Kim',
      role: 'Lead Developer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with background video */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          src="/about.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-[#76d3ff]">Octazen</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto leading-relaxed">
              We are a team of passionate technologists dedicated to transforming businesses 
              through innovative digital solutions.
            </p>
          </motion.div>
        </div>
      </section>


      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-octazen-800 rounded-lg flex items-center justify-center mr-4">
                  <Target size={24} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To empower businesses with cutting-edge technology solutions that drive growth, 
                efficiency, and innovation. We believe that every organization deserves access 
                to world-class digital tools that can transform their operations and customer experiences.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Through our expertise in software development, mobile applications, and digital 
                transformation, we help companies navigate the complexities of the modern digital 
                landscape and emerge stronger, more competitive, and future-ready.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-octazen-800 rounded-lg flex items-center justify-center mr-4">
                  <Eye size={24} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To be the leading technology partner for businesses worldwide, known for our 
                innovative solutions, exceptional service, and unwavering commitment to client success.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We envision a future where technology seamlessly enhances human potential, 
                where businesses operate with unprecedented efficiency, and where digital 
                transformation creates opportunities for growth and prosperity for all.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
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
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These fundamental principles guide everything we do and shape our relationships 
              with clients, partners, and each other.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl p-8 shadow-lg card-hover text-center"
              >
                <div className="w-16 h-16 rounded-xl bg-[#e9f2fa] ring-1 ring-[#c9e0f5] flex items-center justify-center mx-auto mb-6">
                  <value.icon size={36} className="text-[#246a9b]" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Story Section - Timeline */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center"
            >
              Our Story
            </motion.h2>

          <div className="max-w-6xl mx-auto relative">
            {/* Single big logo icon on the left */}
            <img
              src="/timeline.png"
              alt="Timeline Logo"
              className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 w-[300px] h-[300px] object-contain opacity-80 pointer-events-none"
            />
            {/* Vertical line */}
            <div className="absolute left-10 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gray-300" />

            <div className="space-y-10">
              {/* 2018 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative flex md:grid md:grid-cols-2 md:gap-12"
              >
                <div className="hidden md:flex md:justify-end">
                  <div className="text-right">
                    <div className="text-[#246a9b] font-semibold">2018</div>
                    <div className="text-gray-900 text-xl font-bold">Humble Beginnings</div>
                  </div>
                </div>
                <div className="absolute left-10 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-white ring-4 ring-[#246a9b] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#246a9b]" />
                </div>
                <div className="ml-16 md:ml-0">
                  <p className="text-gray-700 leading-relaxed bg-white/70 rounded-lg p-4">
                    Octazen Technologies was founded with a clear mission: make modern technology
                    accessible and beneficial for businesses of all sizes.
                  </p>
                </div>
              </motion.div>

              {/* 2020 */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
                className="relative flex md:grid md:grid-cols-2 md:gap-12"
              >
                <div className="hidden md:flex md:justify-end">
                  <div className="text-right">
                    <div className="text-[#246a9b] font-semibold">2020</div>
                    <div className="text-gray-900 text-xl font-bold">Growing Partnerships</div>
                  </div>
                </div>
                <div className="absolute left-10 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-white ring-4 ring-[#246a9b] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#246a9b]" />
                </div>
                <div className="ml-16 md:ml-0">
                  <p className="text-gray-700 leading-relaxed bg-white/70 rounded-lg p-4">
                    We expanded our team and capabilities, delivering end‑to‑end mobile and web
                    solutions for clients across industries.
                  </p>
                </div>
              </motion.div>

              {/* 2022 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="relative flex md:grid md:grid-cols-2 md:gap-12"
              >
                <div className="hidden md:flex md:justify-end">
                  <div className="text-right">
                    <div className="text-[#246a9b] font-semibold">2022</div>
                    <div className="text-gray-900 text-xl font-bold">Scaling Delivery</div>
                  </div>
                </div>
                <div className="absolute left-10 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-white ring-4 ring-[#246a9b] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#246a9b]" />
                </div>
                <div className="ml-16 md:ml-0">
                  <p className="text-gray-700 leading-relaxed bg-white/70 rounded-lg p-4">
                    Introduced robust processes, QA automation, and DevOps to ship faster while
                    maintaining quality and reliability at scale.
                  </p>
                </div>
              </motion.div>

              {/* 2025 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="relative flex md:grid md:grid-cols-2 md:gap-12"
              >
                <div className="hidden md:flex md:justify-end">
                  <div className="text-right">
                    <div className="text-[#246a9b] font-semibold">2025</div>
                    <div className="text-gray-900 text-xl font-bold">Forward Together</div>
                  </div>
                </div>
                <div className="absolute left-10 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-white ring-4 ring-[#246a9b] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#246a9b]" />
                </div>
                <div className="ml-16 md:ml-0">
                  <p className="text-gray-700 leading-relaxed bg-white/70 rounded-lg p-4">
                    We continue to innovate with AI‑powered experiences, cloud‑native platforms,
                    and human‑centered design to deliver measurable impact.
                  </p>
                </div>
            </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* Why Choose Us (after Our Story) */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-700 leading-8 text-justify">
              Octazen Technologies stands out as a partner-driven technology company — not just a
              service provider. We combine technical precision, creative vision, and operational
              excellence to craft digital solutions that deliver sustainable growth.
            </p>
            <h3 className="mt-8 font-semibold text-gray-900">Key Reasons to Partner with Us:</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-[#e9f2fa] ring-1 ring-[#c9e0f5] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#246a9b]">✔</span>
                </div>
                <span className="text-gray-700">Leadership experience in IT delivery</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-[#e9f2fa] ring-1 ring-[#c9e0f5] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#246a9b]">✔</span>
                </div>
                <span className="text-gray-700">Agile methodology with a client-first approach</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-[#e9f2fa] ring-1 ring-[#c9e0f5] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#246a9b]">✔</span>
                </div>
                <span className="text-gray-700">Timely MVP delivery and scalability for future growth</span>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-lg bg-[#e9f2fa] ring-1 ring-[#c9e0f5] flex items-center justify-center flex-shrink-0">
                  <span className="text-[#246a9b]">✔</span>
                </div>
                <span className="text-gray-700">Secure, optimized, and maintainable codebase</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About; 