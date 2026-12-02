import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

interface CtaBandProps {
  title: string;
  description: string;
  secondaryText?: string;
  buttonText: string;
  buttonTo?: string;
  buttonHref?: string;
  buttonIcon?: 'arrow' | 'mail';
  emailNote?: string;
}

const floatingShapes = [
  { size: 10, top: '18%', left: '8%', delay: '0s', duration: '9s' },
  { size: 6, top: '72%', left: '14%', delay: '1.2s', duration: '11s' },
  { size: 14, top: '28%', left: '78%', delay: '0.6s', duration: '10s' },
  { size: 8, top: '64%', left: '86%', delay: '2s', duration: '12s' },
  { size: 5, top: '42%', left: '22%', delay: '1.5s', duration: '8s' },
  { size: 12, top: '16%', left: '55%', delay: '0.3s', duration: '13s' },
  { size: 7, top: '78%', left: '48%', delay: '2.4s', duration: '9.5s' },
  { size: 9, top: '36%', left: '92%', delay: '1.8s', duration: '10.5s' },
  { size: 4, top: '58%', left: '6%', delay: '0.9s', duration: '7.5s' },
  { size: 11, top: '84%', left: '70%', delay: '1.1s', duration: '11.5s' },
];

const CtaBand: React.FC<CtaBandProps> = ({
  title,
  description,
  secondaryText,
  buttonText,
  buttonTo,
  buttonHref,
  buttonIcon = 'arrow',
  emailNote,
}) => {
  const Icon = buttonIcon === 'mail' ? Mail : ArrowRight;

  const buttonClassName =
    'inline-flex items-center justify-center gap-2.5 text-white font-semibold text-base md:text-lg py-3.5 px-8 rounded-xl transition-all duration-300';
  const buttonStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #38bdf8 0%, #2ab2f2 45%, #1f4e79 100%)',
    boxShadow: '0 10px 30px rgba(42, 178, 242, 0.45), 0 0 0 1px rgba(255,255,255,0.08) inset',
  };

  const buttonContent = (
    <>
      {buttonIcon === 'mail' && <Icon size={20} />}
      <span>{buttonText}</span>
      {buttonIcon === 'arrow' && <Icon size={20} />}
    </>
  );

  return (
    <section className="relative overflow-hidden w-full">
      <div
        className="relative w-full text-center px-6 py-16 md:px-12 md:py-20 border-y border-[#2ab2f2]/20"
        style={{
          background:
            'linear-gradient(160deg, rgba(12,22,40,0.98) 0%, rgba(8,16,32,0.99) 50%, rgba(6,12,26,1) 100%)',
        }}
      >
        {/* Soft aqua glow fields */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-[#2ab2f2]/15 blur-3xl" />
          <div className="absolute -bottom-28 right-1/5 w-80 h-80 rounded-full bg-[#67e8f9]/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full bg-[#22d3ee]/5 blur-3xl" />

          {/* Animated aqua particles */}
          {floatingShapes.map((shape, index) => (
            <span
              key={index}
              className="cta-float-shape absolute rounded-full"
              style={{
                width: shape.size,
                height: shape.size,
                top: shape.top,
                left: shape.left,
                animationDelay: shape.delay,
                animationDuration: shape.duration,
                background:
                  index % 3 === 0
                    ? 'rgba(103, 232, 249, 0.55)'
                    : index % 3 === 1
                      ? 'rgba(42, 178, 242, 0.5)'
                      : 'rgba(125, 211, 252, 0.45)',
                boxShadow:
                  index % 2 === 0
                    ? '0 0 12px rgba(103, 232, 249, 0.55)'
                    : '0 0 10px rgba(42, 178, 242, 0.45)',
              }}
            />
          ))}

          {/* Soft aqua rings */}
          <span className="cta-float-ring absolute top-[22%] left-[18%] w-16 h-16 rounded-full border border-[#67e8f9]/25" />
          <span className="cta-float-ring absolute bottom-[20%] right-[16%] w-24 h-24 rounded-full border border-[#2ab2f2]/20" style={{ animationDelay: '1.4s' }} />
          <span className="cta-float-ring absolute top-[60%] left-[72%] w-10 h-10 rounded-full border border-[#a5f3fc]/20" style={{ animationDelay: '2.2s' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.35 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white mb-5"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            viewport={{ once: true }}
          >
            {title}
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-slate-300 mb-4 leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            viewport={{ once: true }}
          >
            {description}
          </motion.p>
          {secondaryText && (
            <motion.p
              className="text-slate-400 mb-9 leading-relaxed"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              viewport={{ once: true }}
            >
              {secondaryText}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex"
          >
            {buttonHref ? (
              <a href={buttonHref} className={`${buttonClassName} glow-pulse`} style={buttonStyle}>
                {buttonContent}
              </a>
            ) : (
              <Link to={buttonTo || '/contact'} className={`${buttonClassName} glow-pulse`} style={buttonStyle}>
                {buttonContent}
              </Link>
            )}
          </motion.div>

          {emailNote && (
            <motion.p
              className="text-slate-400 mt-5 text-sm md:text-base"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              viewport={{ once: true }}
            >
              Email us at:{' '}
              <a
                href={`mailto:${emailNote}`}
                className="text-[#2ab2f2] font-medium hover:underline"
              >
                {emailNote}
              </a>
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBand;
