import React from 'react';
import { motion } from 'framer-motion';
import {
  Code, Database, Cloud, Smartphone, Shield,
  Zap, Settings, CheckCircle
} from 'lucide-react';
import Tagline from '../components/Tagline';
import CtaBand from '../components/CtaBand';
import { Reveal, Stagger, StaggerItem, HeroReveal } from '../components/Reveal';

const Technologies: React.FC = () => {
  const techCategories = [
    {
      category: 'Frontend Development',
      icon: Code,
      intro:
        'We craft fast, accessible interfaces with component-driven frameworks and strict typing so apps stay consistent and easy to evolve.',
      technologies: [
        { name: 'React', logo: './react.jpg' },
        { name: 'Vue.js', logo: './vue%20js.jpg' },
        { name: 'Angular', logo: './angular.jpg' },
        { name: 'TypeScript', logo: './typescript.jpg' },
        { name: 'Tailwind CSS', logo: './tailwind_css.jpg' },
        { name: 'Next.js', logo: './nextjs.jpg' },
      ],
    },
    {
      category: 'Backend Development',
      icon: Database,
      intro:
        'We build secure APIs and services for business logic, integrations, and traffic-choosing the language that best fits each workload.',
      technologies: [
        { name: 'Node.js', logo: './nodejs.jpg' },
        { name: 'Python', logo: './python.jpg' },
        { name: 'Java', logo: './java.jpg' },
        { name: 'C#', logo: './c%23.png' },
        { name: 'Go', logo: './go.jpg' },
        { name: 'PHP', logo: './Php.jpg' },
      ],
    },
    {
      category: 'Mobile Development',
      icon: Smartphone,
      intro:
        'We build iOS and Android apps that feel native and load quickly-native or cross-platform from a shared codebase as your goals require.',
      technologies: [
        { name: 'React Native', logo: './react%20native.jpg' },
        { name: 'Flutter', logo: './flutter.jpg' },
        { name: 'iOS (Swift)', logo: './swift.jpg' },
        { name: 'Android (Kotlin)', logo: './kotline.png' },
        { name: 'Xamarin', logo: './xamrin.jpg' },
        { name: 'Ionic', logo: './ionic.jpg' },
      ],
    },
    {
      category: 'Cloud & DevOps',
      icon: Cloud,
      intro:
        'We design cloud foundations that scale on demand, recover quickly, and stay cost-efficient with automated pipelines and infrastructure as code.',
      technologies: [
        { name: 'AWS', logo: './aws.jpg' },
        { name: 'Azure', logo: './azure.png' },
        { name: 'Google Cloud', logo: './google-cloud.jpg' },
        { name: 'Docker', logo: './docker.png' },
        { name: 'Kubernetes', logo: './kubernet.png' },
        { name: 'Terraform', logo: './teraform.jpg' },
      ],
    },
    {
      category: 'Databases',
      icon: Database,
      intro:
        'We match relational, document, cache, and search engines to your access patterns, volumes, and consistency needs for faster, more reliable apps.',
      technologies: [
        { name: 'PostgreSQL', logo: './postgrey.jpg' },
        { name: 'MongoDB', logo: './mongodb.jpg' },
        { name: 'MySQL', logo: './mysql.svg' },
        { name: 'Redis', logo: './redis.jpg' },
        { name: 'Elasticsearch', logo: './elasticsearch.png' },
        { name: 'DynamoDB', logo: './dynamodb.png' },
      ],
    },
    {
      category: 'AI & Machine Learning',
      icon: Zap,
      intro:
        'We use proven AI frameworks and language models to add predictions, recommendations, and assistants-always with production readiness in mind.',
      technologies: [
        { name: 'TensorFlow', logo: './tensorflow.jpg' },
        { name: 'PyTorch', logo: './pytorch.jpg' },
        { name: 'Scikit-learn', logo: './scikitlearn.jpg' },
        { name: 'OpenAI API', logo: './openai.jpg' },
        { name: 'Hugging Face', logo: './huggingface.png' },
        { name: 'Pandas', logo: './pandas.jpg' },
      ],
    },
  ];

  const expertise = [
    {
      title: 'Full-Stack Development',
      description:
        'End-to-end products from UI to database-with design, APIs, and data models aligned for faster delivery.',
      icon: Code,
    },
    {
      title: 'Cloud Architecture',
      description:
        'Scalable systems on AWS, Azure, and Google Cloud-with cost, availability, and security planned upfront.',
      icon: Cloud,
    },
    {
      title: 'DevOps & CI/CD',
      description:
        'Automated build, test, and deploy pipelines for confident releases-with monitoring that spots issues early.',
      icon: Settings,
    },
    {
      title: 'Security & Compliance',
      description:
        'Encryption, access controls, and audit logging keep sensitive healthcare and finance data protected.',
      icon: Shield,
    },
  ];

  const reasons = [
    {
      title: 'Proven & Reliable',
      text: 'We rely on battle-tested technologies with strong communities and long production track records-software you can depend on across industries.',
    },
    {
      title: 'Scalable & Future-Proof',
      text: 'Our architecture grows from first release to thousands of users without a rewrite, with modular designs that adopt new capabilities easily.',
    },
    {
      title: 'Performance Optimized',
      text: 'We prioritise quick load times, smooth interactions, and efficient resource use-so users enjoy a responsive experience on any device.',
    },
  ];

  const highlights = [
    'Modern JavaScript frameworks (React, Vue, Angular) for rich, responsive web experiences',
    'Cloud-native development with microservices and serverless components',
    'AI/ML integration, from predictive models to LLM-powered assistants',
    'Mobile-first responsive design, plus native iOS and Android apps',
    'DevOps automation and CI/CD pipelines for fast, safe releases',
    'Security-first development practices and compliance-ready architecture',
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
          src="./technology.mp4"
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
                Our <span className="text-[#76d3ff]">Technology Stack</span>
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.24}>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
                A carefully chosen stack that balances proven reliability with modern capability-so
                every product performs today and adapts for tomorrow.
              </p>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* Delivery paragraph */}
      <section className="section-padding pb-0 md:pb-0">
        <div className="container-custom">
          <Reveal className="glass-card p-8 md:p-12 max-w-5xl mx-auto text-center" direction="scale">
            <p className="text-[#2ab2f2] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Technology in Practice
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 section-fade-line">
              Real Systems on <span className="text-[#76d3ff]">Web, iOS &amp; Android</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mt-6">
              Our technology choices are proven in real deliveries-a Healthcare System with iOS
              and Android apps, and a Courier ERP System as a web portal and PWA. These projects use
              modern frameworks, secure APIs, and cloud-ready backends that keep data in sync and protected.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Technology Categories */}
      <section className="section-padding">
        <div className="container-custom">
          <Reveal className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 section-fade-line">
              Tools We <span className="text-[#76d3ff]">Build With</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              A closer look at the languages, frameworks, and platforms our teams use every day,
              and why each one earns its place in our toolkit.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 lg:grid-cols-2 gap-12" stagger={0.1}>
            {techCategories.map((category) => (
              <StaggerItem key={category.category}>
                <motion.div whileHover={{ y: -6 }} className="glass-card p-8 h-full">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 rounded-xl icon-chip flex items-center justify-center mr-4 flex-shrink-0 icon-float glow-pulse">
                      <category.icon size={40} className="text-[#2ab2f2]" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      {category.category}
                    </h2>
                  </div>
                  <p className="text-slate-400 leading-relaxed mb-8">
                    {category.intro}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {category.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.45, delay: techIndex * 0.05 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.03, y: -2 }}
                        className="relative group"
                      >
                        <div className="h-full bg-white/5 rounded-lg p-4 hover:bg-[#2ab2f2]/10 border border-white/5 transition-colors duration-300 cursor-pointer">
                          <div className="flex flex-col items-center text-center gap-3">
                            <div className="w-16 h-16 rounded-xl bg-[#0a1224] border border-white/10 flex items-center justify-center overflow-hidden">
                              <img
                                src={tech.logo}
                                alt={`${tech.name} logo`}
                                className="w-full h-full object-contain rounded-xl"
                                loading="lazy"
                              />
                            </div>
                            <h3 className="font-semibold text-white group-hover:text-[#2ab2f2] transition-colors">
                              {tech.name}
                            </h3>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="section-padding gradient-bg">
        <div className="container-custom">
          <Reveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 section-fade-line">
              Our Areas of <span className="text-[#76d3ff]">Expertise</span>
            </h2>
            <p className="text-base text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              We specialise in technology solutions across modern software development and
              deployment-turning ideas into secure, scalable, production-ready products.
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" stagger={0.1}>
            {expertise.map((item) => (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="glass-card p-8 text-center h-full"
                >
                  <div className="w-16 h-16 rounded-xl icon-chip flex items-center justify-center mx-auto mb-6 glow-pulse">
                    <item.icon size={36} className="text-[#2ab2f2]" />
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

      {/* Why Our Tech Stack Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Why Choose Our <span className="text-[#76d3ff]">Technology Stack?</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Technology should serve your business goals, not the other way around. Here is how
                our approach to tools and architecture protects your investment.
              </p>
              <div className="space-y-6">
                {reasons.map((reason, index) => (
                  <div key={reason.title} className="flex items-start space-x-4">
                    <div className="w-8 h-8 icon-chip rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-[#76d3ff] font-bold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {reason.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed">
                        {reason.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div
                className="rounded-2xl p-8 text-white shadow-[0_14px_44px_rgba(42,178,242,0.2)]"
                style={{
                  background: 'linear-gradient(135deg, #2ab2f2 0%, #246a9b 50%, #1f4e79 100%)'
                }}
              >
                <h3 className="text-2xl font-bold mb-3">
                  Technology Highlights
                </h3>
                <p className="text-white/85 leading-relaxed mb-6">
                  The capabilities that power the solutions we deliver, from first prototype to
                  production scale.
                </p>
                <Stagger className="space-y-4" stagger={0.07}>
                  {highlights.map((item) => (
                    <StaggerItem key={item} className="flex items-start space-x-3">
                      <CheckCircle size={20} className="flex-shrink-0 mt-0.5 text-white" />
                      <span>{item}</span>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to Build with Modern Technology?"
        description="Let's discuss how our technology expertise can help bring your vision to life with cutting-edge solutions."
        buttonText="Start Your Project"
        buttonTo="/contact"
        emailNote="contact@octazentechnologies.com"
      />
    </div>
  );
};

export default Technologies;
