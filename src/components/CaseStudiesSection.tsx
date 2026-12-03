import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, MonitorSmartphone } from 'lucide-react';
import { caseStudies } from '../data/caseStudies';
import { Reveal, Stagger, StaggerItem } from './Reveal';

interface CaseStudiesSectionProps {
  showAllDetails?: boolean;
  heading?: string;
  subheading?: string;
}

const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  showAllDetails = false,
  heading = 'Projects & Case Studies',
  subheading = 'Real products we designed and delivered—covering web portals and mobile applications for iOS and Android.',
}) => {
  return (
    <section className="section-padding gradient-bg">
      <div className="container-custom">
        <Reveal className="text-center mb-14">
          <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Success Stories
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">{heading}</h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">{subheading}</p>
        </Reveal>

        <div className="space-y-10">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -4 }}
              className="glass-card overflow-hidden grid grid-cols-1 lg:grid-cols-2"
            >
              <div className={`relative min-h-[260px] lg:min-h-full overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <motion.img
                  src={study.image}
                  alt={study.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/35 to-transparent" />
                <motion.div
                  className="absolute bottom-4 left-4 right-4"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <span className="inline-flex text-xs font-medium px-3 py-1 rounded-full bg-[#2ab2f2]/20 text-[#76d3ff] border border-[#2ab2f2]/30">
                    {study.category}
                  </span>
                </motion.div>
              </div>

              <div className={`p-7 md:p-9 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{study.title}</h3>
                <p className="text-[#2ab2f2] font-medium mb-4">{study.subtitle}</p>
                <p className="text-slate-400 leading-relaxed mb-5">{study.summary}</p>

                <Stagger className="flex flex-wrap gap-2 mb-6" stagger={0.05}>
                  {study.platforms.map((platform) => (
                    <StaggerItem key={platform}>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-200">
                        <MonitorSmartphone size={13} className="text-[#2ab2f2]" />
                        {platform}
                      </span>
                    </StaggerItem>
                  ))}
                </Stagger>

                {showAllDetails && (
                  <div className="space-y-5 mb-6">
                    {[
                      { title: 'Challenge', text: study.challenge },
                      { title: 'Solution', text: study.solution },
                      { title: 'Outcome', text: study.outcome },
                    ].map((block, blockIndex) => (
                      <Reveal key={block.title} delay={blockIndex * 0.08} direction="left">
                        <h4 className="text-white font-semibold mb-2">{block.title}</h4>
                        <p className="text-slate-400 leading-relaxed text-sm md:text-base">{block.text}</p>
                      </Reveal>
                    ))}
                  </div>
                )}

                <Stagger className="space-y-2.5 mb-6" stagger={0.06}>
                  {study.highlights.slice(0, showAllDetails ? study.highlights.length : 4).map((item) => (
                    <StaggerItem key={item} className="flex items-start gap-2.5 text-slate-400 text-sm md:text-base">
                      <CheckCircle size={18} className="text-[#2ab2f2] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </StaggerItem>
                  ))}
                </Stagger>

                {!showAllDetails && (
                  <motion.div whileHover={{ x: 4 }} className="inline-flex">
                    <Link
                      to="/case-studies"
                      className="inline-flex items-center gap-2 text-[#2ab2f2] font-medium hover:gap-3 transition-all"
                    >
                      View full case study <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
