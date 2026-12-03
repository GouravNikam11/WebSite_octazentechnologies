import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import Logo from './Logo';
import Tagline from './Tagline';
import { Reveal } from './Reveal';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Industries', path: '/industries' },
      { name: 'Technologies', path: '/technologies' },
      { name: 'Case Studies', path: '/case-studies' },
      { name: 'Careers', path: '/careers' },
      { name: 'Contact', path: '/contact' },
    ],
    services: [
      { name: 'AI & ML Solutions', path: '/services' },
      { name: 'SaaS', path: '/services' },
      { name: 'Software Development', path: '/services' },
      { name: 'Lead Generation', path: '/services' },
      { name: 'Business Consultancy', path: '/services' },
      { name: 'Digital Marketing', path: '/services' },
    ],
  };

  const WhatsAppIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width="20"
      height="20"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );

  const TriangleArrowIcon = () => {
    const uniqueId = `triangleGradient-${Math.random().toString(36).substr(2, 9)}`;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="16"
        height="16"
        className="flex-shrink-0"
      >
        <defs>
          <linearGradient id={uniqueId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="1" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="1" />
          </linearGradient>
        </defs>
        {/* Main triangle with gradient */}
        <path
          d="M6 6 L18 12 L6 18 Z"
          fill={`url(#${uniqueId})`}
          stroke="#1e40af"
          strokeWidth="0.3"
        />
        {/* Highlight for 3D effect */}
        <path
          d="M7 8 L14 12 L7 16 Z"
          fill="#93c5fd"
          opacity="0.6"
        />
        {/* Shadow/depth effect */}
        <path
          d="M6 18 L18 12 L18 12.5 L6.5 18 Z"
          fill="#1e3a8a"
          opacity="0.3"
        />
      </svg>
    );
  };

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/octazen-technologies-607741387/', label: 'LinkedIn', isComponent: false },
    { icon: WhatsAppIcon, href: 'https://wa.me/918087325950', label: 'WhatsApp', isComponent: true },
    { icon: Phone, href: 'tel:+918087325950', label: 'Call', isComponent: false },
  ];

  return (
    <footer className="bg-[#050816] text-white border-t border-white/10">
      <div className="container-custom">
        <div className="section-padding pb-6 md:pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8">
            {/* Company Info */}
            <Reveal className="text-center md:text-left flex flex-col items-center md:items-start">
              <div className="mb-6 flex justify-center md:justify-start w-full">
                <Logo size="lg" className="justify-center md:justify-start mx-auto md:mx-0" />
              </div>
              <div className="mb-4 flex justify-center md:justify-start w-full">
                <Tagline />
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed max-w-md md:max-w-none">
                Empowering businesses with AI &amp; ML, SaaS, Software Development,
                Lead Generation, Consultancy &amp; Digital Marketing. We transform ideas into digital reality.
              </p>
              <div className="space-y-3 inline-flex flex-col items-center md:items-start">
                <div className="flex items-center space-x-3 text-gray-300">
                  <Mail size={18} className="shrink-0" />
                  <a 
                    href="mailto:contact@octazentechnologies.com"
                    className="hover:text-[#2ab2f2] transition-colors duration-200 break-all min-w-0"
                  >
                    contact@octazentechnologies.com
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Phone size={18} className="shrink-0" />
                  <a 
                    href="tel:+918087325950"
                    className="hover:text-[#2ab2f2] transition-colors duration-200"
                  >
                    +91 808 732 5950
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin size={18} className="shrink-0" />
                  <span>Pune & Kolhapur, Maharashtra, India</span>
                </div>
              </div>
            </Reveal>

            {/* Company + Services: 50/50 on mobile */}
            <div className="grid grid-cols-2 gap-4 mt-8 lg:mt-0 lg:contents">
              {/* Company Links */}
              <Reveal delay={0.1} className="lg:mt-12 text-left flex flex-col items-start min-w-0">
                <h3 className="text-lg font-semibold mb-6">Company</h3>
                <ul className="space-y-3 w-full">
                  {footerLinks.company.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="flex items-center space-x-2 text-gray-300 hover:text-[#2ab2f2] transition-colors duration-200 text-sm sm:text-base"
                      >
                        <TriangleArrowIcon />
                        <span>{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>

              {/* Services Links */}
              <Reveal delay={0.18} className="lg:mt-12 text-left flex flex-col items-start min-w-0">
                <h3 className="text-lg font-semibold mb-6">Services</h3>
                <ul className="space-y-3 w-full">
                  {footerLinks.services.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="flex items-center space-x-2 text-gray-300 hover:text-[#2ab2f2] transition-colors duration-200 text-sm sm:text-base"
                      >
                        <TriangleArrowIcon />
                        <span>{link.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Social Links */}
            <Reveal delay={0.26} className="mt-8 lg:mt-12 text-center md:text-left flex flex-col items-center md:items-start">
              <h3 className="text-lg font-semibold mb-6">Connect Us</h3>
              <div className="flex justify-center md:justify-start space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-[#246a9b] hover:border-[#2ab2f2]/40 transition-colors duration-200"
                    aria-label={social.label}
                  >
                    {social.isComponent ? (
                      <social.icon />
                    ) : (
                      <social.icon size={20} />
                    )}
                  </motion.a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Bottom Bar */}
          <Reveal delay={0.3} className="border-t border-white/10 mt-8 pt-6 pb-16 md:pb-4">
            <div className="w-full flex flex-col items-center justify-center text-center gap-3 md:flex-row md:justify-between md:text-left md:pr-20">
              <p className="w-full md:w-auto text-gray-400 text-sm text-center md:text-left">
                © {currentYear} Octazen Technologies. All rights reserved.
              </p>
              <div className="w-full md:w-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                <Link
                  to="/privacy-policy"
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms"
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 