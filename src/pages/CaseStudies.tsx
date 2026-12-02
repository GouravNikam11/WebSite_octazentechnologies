import React from 'react';
import { Reveal, HeroReveal } from '../components/Reveal';
import Tagline from '../components/Tagline';
import CaseStudiesSection from '../components/CaseStudiesSection';
import CtaBand from '../components/CtaBand';

const CaseStudies: React.FC = () => {
  return (
    <div className="min-h-screen pt-14 md:pt-20">
      {/* Hero */}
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
                Case <span className="text-[#76d3ff]">Studies</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.2}>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                Explore real products we designed and delivered—including a Healthcare System and a
                Courier System—built as web portals with companion mobile applications for iOS and
                Android. Each engagement shows how we turn operational challenges into dependable,
                user-focused digital platforms.
              </p>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding pb-0">
        <div className="container-custom">
          <Reveal direction="scale" className="glass-card p-8 md:p-10 max-w-4xl mx-auto text-center">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Proven Delivery
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">
              From Challenge to <span className="text-[#76d3ff]">Live Product</span>
            </h2>
            <p className="text-lg text-slate-300 leading-relaxed mt-6">
              Our case studies highlight end-to-end work across discovery, design, engineering,
              and launch. We focus on outcomes that matter—clearer workflows, stronger visibility,
              and products that perform for real users on web and mobile.
            </p>
          </Reveal>
        </div>
      </section>

      <CaseStudiesSection
        showAllDetails={true}
        heading="Featured Projects"
        subheading="Detailed looks at the Healthcare System and Courier System we successfully delivered as web portals with iOS and Android applications."
      />

      <CtaBand
        title="Want Results Like These?"
        description="Share your product idea or operational challenge, and we will help you shape a clear path from concept to launch."
        secondaryText="Whether you need a web portal, mobile apps, or a full digital platform, our team is ready to help."
        buttonText="Start a Conversation"
        buttonTo="/contact"
        emailNote="contact@octazentechnologies.com"
      />
    </div>
  );
};

export default CaseStudies;
