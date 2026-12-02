import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code, Database, Cloud, Smartphone, Shield,
  Zap, Settings, ArrowRight, CheckCircle
} from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Tagline from '../components/Tagline';
import CaseStudiesSection from '../components/CaseStudiesSection';
import CtaBand from '../components/CtaBand';
import { Reveal, Stagger, StaggerItem, HeroReveal } from '../components/Reveal';

const Technologies: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  const techCategories = [
    {
      category: 'Frontend Development',
      icon: Code,
      intro:
        'Our frontend engineers craft fast, accessible, and visually polished interfaces that users enjoy. We choose component-driven frameworks and strict typing so applications stay consistent, testable, and easy to evolve.',
      technologies: [
        { name: 'React', logo: '⚛️', description: 'Component-based UI library for building fast, interactive interfaces, and the backbone of our web portals and dashboards.' },
        { name: 'Vue.js', logo: '💚', description: 'Lightweight progressive framework that is ideal for rapid development of clean, reactive user interfaces.' },
        { name: 'Angular', logo: '🅰️', description: 'Full-featured platform suited to large enterprise applications that need structure and long-term maintainability.' },
        { name: 'TypeScript', logo: '📘', description: 'Typed superset of JavaScript that catches errors early and makes large codebases safer to change.' },
        { name: 'Tailwind CSS', logo: '🎨', description: 'Utility-first CSS framework that speeds up building consistent, responsive, and themeable designs.' },
        { name: 'Next.js', logo: '⚡', description: 'React framework with server-side rendering and static generation for excellent SEO and load times.' },
      ],
    },
    {
      category: 'Backend Development',
      icon: Database,
      intro:
        'Behind every great experience is a dependable server layer. We build secure APIs and services that handle business logic, integrations, and heavy traffic, selecting the language that best fits each workload.',
      technologies: [
        { name: 'Node.js', logo: '🟢', description: 'Event-driven JavaScript runtime for scalable APIs and real-time features such as live tracking and notifications.' },
        { name: 'Python', logo: '🐍', description: 'Versatile language for web services, automation, data processing, and AI-driven backends.' },
        { name: 'Java', logo: '☕', description: 'Mature, enterprise-grade platform for robust, high-performance systems with strict reliability needs.' },
        { name: 'C#', logo: '🔷', description: 'Powerful language for .NET applications, well suited to enterprise software and Windows ecosystems.' },
        { name: 'Go', logo: '🐹', description: 'Fast, compiled language that excels at concurrent, cloud-native microservices.' },
        { name: 'PHP', logo: '🐘', description: 'Proven server-side language for content-rich websites and rapid web application delivery.' },
      ],
    },
    {
      category: 'Mobile Development',
      icon: Smartphone,
      intro:
        'We build mobile apps for iOS and Android that feel native, load quickly, and work reliably in everyday conditions. Depending on your goals, we deliver truly native apps or efficient cross-platform builds from a shared codebase.',
      technologies: [
        { name: 'React Native', logo: '📱', description: 'Cross-platform framework that shares code between iOS and Android while keeping a native look and feel.' },
        { name: 'Flutter', logo: '🦋', description: 'Google toolkit for natively compiled apps with expressive, high-performance custom interfaces.' },
        { name: 'iOS (Swift)', logo: '🍎', description: 'Native iOS development with Swift for the best performance and deep access to Apple platform features.' },
        { name: 'Android (Kotlin)', logo: '🤖', description: 'Modern native Android development with Kotlin for stable, smooth, and maintainable apps.' },
        { name: 'Xamarin', logo: '📲', description: 'Microsoft framework for cross-platform apps that reuse C# code and existing .NET investments.' },
        { name: 'Ionic', logo: '⚡', description: 'Web-technology-based hybrid framework for quickly delivering mobile apps from familiar skills.' },
      ],
    },
    {
      category: 'Cloud & DevOps',
      icon: Cloud,
      intro:
        'We design cloud foundations that scale on demand, recover quickly, and keep costs under control. Automated pipelines and infrastructure as code let us ship updates frequently and safely.',
      technologies: [
        { name: 'AWS', logo: '☁️', description: 'Broad cloud platform for compute, storage, networking, and managed services at any scale.' },
        { name: 'Azure', logo: '🔵', description: 'Microsoft cloud with strong enterprise identity, hybrid, and .NET integrations.' },
        { name: 'Google Cloud', logo: '🌐', description: 'Cloud platform known for data analytics, machine learning, and global networking.' },
        { name: 'Docker', logo: '🐳', description: 'Containerization that packages applications consistently across development, testing, and production.' },
        { name: 'Kubernetes', logo: '⚓', description: 'Orchestration platform that automates deployment, scaling, and healing of containerized workloads.' },
        { name: 'Terraform', logo: '🏗️', description: 'Infrastructure-as-code tool for repeatable, version-controlled cloud environments.' },
      ],
    },
    {
      category: 'Databases',
      icon: Database,
      intro:
        'The right data store makes applications faster and more reliable. We match relational, document, cache, and search engines to your access patterns, volumes, and consistency requirements.',
      technologies: [
        { name: 'PostgreSQL', logo: '🐘', description: 'Advanced open-source relational database with strong integrity, extensibility, and performance.' },
        { name: 'MongoDB', logo: '🍃', description: 'Flexible NoSQL document database for evolving schemas and fast iteration.' },
        { name: 'MySQL', logo: '🐬', description: 'Widely adopted relational database that is dependable for transactional web applications.' },
        { name: 'Redis', logo: '🔴', description: 'In-memory store used for caching, sessions, queues, and real-time messaging.' },
        { name: 'Elasticsearch', logo: '🔍', description: 'Distributed search and analytics engine for fast full-text queries and log insights.' },
        { name: 'DynamoDB', logo: '⚡', description: 'Fully managed AWS NoSQL service delivering consistent low latency at massive scale.' },
      ],
    },
    {
      category: 'AI & Machine Learning',
      icon: Zap,
      intro:
        'We use proven AI frameworks and modern language models to add intelligence to products, from predictions and recommendations to conversational assistants, always with production readiness in mind.',
      technologies: [
        { name: 'TensorFlow', logo: '🧠', description: 'Open-source framework from Google for building and deploying machine learning models at scale.' },
        { name: 'PyTorch', logo: '🔥', description: 'Flexible deep learning framework favoured for research and production-grade neural networks.' },
        { name: 'Scikit-learn', logo: '📊', description: 'Python library of classical machine learning algorithms for classification, regression, and clustering.' },
        { name: 'OpenAI API', logo: '🤖', description: 'Access to advanced language models for chatbots, summarisation, and intelligent automation.' },
        { name: 'Hugging Face', logo: '🤗', description: 'Hub of pre-trained NLP and vision models that accelerates custom AI development.' },
        { name: 'Pandas', logo: '🐼', description: 'Python data analysis library for cleaning, transforming, and exploring datasets.' },
      ],
    },
  ];

  const expertise = [
    {
      title: 'Full-Stack Development',
      description:
        'We deliver complete products from interface to database, keeping design, APIs, and data models aligned. One cohesive team means fewer hand-offs, faster delivery, and a more consistent user experience.',
      icon: Code,
    },
    {
      title: 'Cloud Architecture',
      description:
        'We architect resilient, scalable systems on AWS, Azure, and Google Cloud, using serverless and container approaches where they fit. Cost, availability, and security are planned from the very start.',
      icon: Cloud,
    },
    {
      title: 'DevOps & CI/CD',
      description:
        'Automated build, test, and deployment pipelines let us release often with confidence. Infrastructure as code and monitoring keep environments reproducible and issues visible before users notice.',
      icon: Settings,
    },
    {
      title: 'Security & Compliance',
      description:
        'Secure coding practices, encryption, access controls, and audit logging are standard in our projects. We align with industry standards so sensitive data, especially in healthcare and finance, stays protected.',
      icon: Shield,
    },
  ];

  const reasons = [
    {
      title: 'Proven & Reliable',
      text: 'We rely on battle-tested technologies with strong communities and long track records in production. That means fewer surprises, easier hiring and support, and software you can depend on across industries.',
    },
    {
      title: 'Scalable & Future-Proof',
      text: 'Our architecture choices let your solution grow from a first release to thousands of users without a rewrite. Modular designs and open standards also make it simple to adopt new capabilities as technology evolves.',
    },
    {
      title: 'Performance Optimized',
      text: 'We prioritise tools and patterns that deliver quick load times, smooth interactions, and efficient resource use. Profiling and load testing are part of our workflow so users enjoy a responsive experience on any device.',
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
                We leverage cutting-edge technologies and frameworks to build robust, scalable, and
                innovative solutions for our clients. Our stack is chosen deliberately, balancing
                proven reliability with modern capability, so every product performs well today and
                adapts easily tomorrow. From interfaces to infrastructure, each layer is engineered
                to work together seamlessly.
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
            <p className="text-slate-300 text-lg leading-relaxed mt-6">
              Our technology choices are proven in real deliveries. We have built a Healthcare
              System and a Courier System, each delivered as a web portal together with mobile
              applications for both iOS and Android. These projects use modern web frameworks,
              cross-platform and native-capable mobile stacks, secure APIs, and cloud-ready
              backends. They taught us how to keep data in sync across platforms, support
              real-time updates, and protect sensitive information. The case studies below show
              how that experience comes together.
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
                          <div className="flex items-start space-x-3">
                            <span className="text-2xl">{tech.logo}</span>
                            <div>
                              <h3 className="font-semibold text-white group-hover:text-[#2ab2f2] transition-colors">
                                {tech.name}
                              </h3>
                              <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                                {tech.description}
                              </p>
                            </div>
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
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed mt-6">
              We specialise in comprehensive technology solutions that cover every aspect of
              modern software development and deployment. These core disciplines work together
              to turn ideas into secure, scalable, production-ready products.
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

      {/* Case Studies teaser */}
      <CaseStudiesSection showAllDetails={false} />

      <CtaBand
        title="Ready to Build with Modern Technology?"
        description="Let's discuss how our technology expertise can help bring your vision to life with cutting-edge solutions."
        secondaryText="Tell us what you want to build and we will recommend the right stack, team, and roadmap to get you there."
        buttonText="Start Your Project"
        buttonTo="/contact"
        emailNote="contact@octazentechnologies.com"
      />
    </div>
  );
};

export default Technologies;
