import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, MessageSquare, Search, FileText,
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Tagline from '../components/Tagline';
import { Reveal, Stagger, StaggerItem, HeroReveal } from '../components/Reveal';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'contact@octazentechnologies.com',
      description:
        'Best for project briefs, proposals, and detailed questions. Share as much context as you like and we will reply with thoughtful next steps.',
      link: 'mailto:contact@octazentechnologies.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 808 732 5950',
      description:
        'Prefer to talk it through? Give us a call to discuss your idea, ask a quick question, or arrange a time for a deeper conversation with our team.',
      link: 'tel:+918087325950',
    },
    {
      icon: MapPin,
      title: 'Address',
      value: 'Pune & Kolhapur, Maharashtra, India',
      description:
        'Our teams work from Pune and Kolhapur and collaborate with clients across locations. Reach out to arrange a call or a meeting that suits you.',
      link: '#',
    },
  ];

  const steps = [
    {
      icon: MessageSquare,
      step: '01',
      title: 'We Review Your Message',
      description:
        'Our team reads your message carefully and routes it to the right person, so your question or project idea gets a knowledgeable response instead of a generic reply.',
    },
    {
      icon: Search,
      step: '02',
      title: 'We Reach Out',
      description:
        'We get back to you to understand your goals, users, timeline, and constraints. This conversation is relaxed and free of jargon, and it helps us ask the right questions early.',
    },
    {
      icon: FileText,
      step: '03',
      title: 'We Propose a Plan',
      description:
        'Based on what we learn, we share a clear recommended approach covering scope, technology, milestones, and estimated timelines, so you can decide with confidence.',
    },
  ];

  const faqs = [
    {
      question: 'What services do you offer?',
      answer:
        'We provide AI & ML solutions, SaaS platforms for web and mobile, software development, lead generation, business consultancy, and digital marketing. Engagements can focus on one capability or combine several, depending on your goals and timeline.',
    },
    {
      question: 'How quickly can you start a project?',
      answer:
        'We typically begin projects within 1-2 weeks of contract signing. The exact timeline depends on project complexity and current capacity. Before kickoff we use that time to confirm scope, gather requirements, and set up the right team and tools, so development starts on solid ground. If you have an urgent deadline, tell us early and we will do our best to accommodate it.',
    },
    {
      question: 'What is your typical project timeline?',
      answer:
        'Project timelines vary based on scope and complexity. Small projects may take 4-8 weeks, while larger projects can take 3-6 months. We usually work in short iterations with regular demos, so you see real progress along the way and can adjust priorities as you learn. After a discovery conversation we provide a more precise estimate for your specific project.',
    },
    {
      question: 'Do you provide ongoing support?',
      answer:
        'Yes, we offer various support and maintenance packages to ensure your solution continues to perform optimally after launch. Support can include bug fixes, performance monitoring, security updates, and new feature development. We will help you choose a level of support that fits your product, your users, and your budget.',
    },
    {
      question: 'What industries do you specialize in?',
      answer:
        'We have experience across multiple industries including healthcare, finance, e-commerce, education, and more. We adapt our approach to your specific needs by learning your domain, your users, and any regulatory or compliance requirements. If your industry is not listed, get in touch. Strong engineering and a willingness to learn carry across sectors.',
    },
    {
      question: 'How do we get started with Octazen?',
      answer:
        'Simply reach out through the contact form, email, phone, or WhatsApp with a short note about your goals. We will schedule a discovery conversation, understand your requirements, and share a clear recommended approach with scope, timeline, and next steps—so you can decide with confidence before any commitment.',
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
          src="./contact.mp4"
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
                Get in <span className="text-[#76d3ff]">Touch</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.24}>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                Ready to start a project in AI &amp; ML, SaaS, software development, lead
                generation, consultancy, or digital marketing? We'd love to hear from you. Whether
                you have a fully formed idea or a challenge you are still defining, our team is
                happy to listen and share honest, practical advice.
              </p>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <Reveal direction="left">
              <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                Write to Us
              </p>
              <h2 className="text-3xl font-bold text-white mb-4">Send Us a Message</h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                Fill in the form below and tell us a little about what you have in mind. The more
                context you share, such as your goals, target users, preferred timeline, or any
                existing systems, the better we can prepare for our first conversation. There is
                no obligation, and every message receives a personal reply.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6 glass-card p-6 md:p-8">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 text-white placeholder-slate-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2ab2f2] focus:border-[#2ab2f2] transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 text-white placeholder-slate-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2ab2f2] focus:border-[#2ab2f2] transition-colors"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 text-white placeholder-slate-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2ab2f2] focus:border-[#2ab2f2] transition-colors resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                {/* Submit Status */}
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 p-4 bg-green-500/10 border border-green-400/30 rounded-lg"
                  >
                    <CheckCircle size={20} className="text-green-400" />
                    <span className="text-green-300">Message sent successfully! We'll get back to you soon.</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 p-4 bg-red-500/10 border border-red-400/30 rounded-lg"
                  >
                    <AlertCircle size={20} className="text-red-400" />
                    <span className="text-red-300">Something went wrong. Please try again.</span>
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </form>
            </Reveal>

            {/* Contact Information */}
            <Reveal direction="right" delay={0.2}>
              <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                Reach Us Directly
              </p>
              <h2 className="text-3xl font-bold text-white mb-4">Contact Information</h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                Prefer to reach out the traditional way? Use any of the channels below. We
                aim to respond promptly, and we are always glad to jump on a call to talk through
                your needs in more detail.
              </p>

              <Stagger className="space-y-6" delay={0.2}>
                {contactInfo.map((info) => (
                  <StaggerItem key={info.title}>
                    <motion.a
                      href={info.link}
                      whileHover={{ y: -5 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                      className="flex items-start space-x-4 p-6 glass-card hover:bg-[#2ab2f2]/10 transition-colors duration-300 group"
                    >
                      <div className="w-12 h-12 rounded-xl icon-chip flex items-center justify-center flex-shrink-0 icon-float">
                        <info.icon size={24} className="text-[#2ab2f2]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{info.title}</h3>
                        <p className="text-[#76d3ff] font-medium mb-2 group-hover:text-[#2ab2f2] transition-colors">
                          {info.value}
                        </p>
                        <p className="text-slate-400 text-sm leading-relaxed">{info.description}</p>
                      </div>
                    </motion.a>
                  </StaggerItem>
                ))}
              </Stagger>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <Reveal className="text-center mb-14">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              The Process
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">What Happens Next</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              Wondering what to expect after you hit send? Here is a simple look at how we
              handle every new enquiry, from first message to a clear plan of action.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6" stagger={0.12}>
            {steps.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="glass-card p-8 text-center card-hover h-full"
                >
                  <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-gradient-to-br from-[#2ab2f2] to-[#1f4e79] flex items-center justify-center shadow-[0_0_28px_rgba(42,178,242,0.35)] glow-pulse">
                    <item.icon size={28} className="text-white" />
                  </div>
                  <div className="text-xs font-semibold text-[#2ab2f2] mb-2">{item.step}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <Reveal className="text-center mb-16">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              FAQ
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 section-fade-line">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              Get quick answers to common questions about our services and process. If you cannot
              find what you are looking for, send us a message and we will be happy to help.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6" stagger={0.1}>
            {faqs.map((faq) => (
              <StaggerItem key={faq.question} className="h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="glass-card p-8 card-hover h-full"
                >
                  <h3 className="text-xl font-bold text-white mb-4">{faq.question}</h3>
                  <p className="text-slate-400 leading-relaxed">{faq.answer}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
};

export default Contact;
