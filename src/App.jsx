import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Server, 
  Code, 
  Database, 
  Cloud, 
  Terminal, 
  Menu, 
  X, 
  ChevronDown, 
  Briefcase, 
  GraduationCap, 
  ArrowUp,
  ExternalLink,
  Award,
  Smartphone,
  Globe,
  Cpu,
  Layers
} from 'lucide-react';

// --- Utility Components ---

const FadeInSection = ({ children, delay = 0, threshold = 0.1 }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      });
    }, { threshold: threshold });
    
    const currentElement = domRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }
    
    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [threshold]);

  return (
    <div
      ref={domRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </div>
  );
};

const Typewriter = ({ words, wait = 3000 }) => {
  const [txt, setTxt] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const current = wordIndex % words.length;
      const fullTxt = words[current];

      if (isDeleting) {
        setTxt(fullTxt.substring(0, txt.length - 1));
        setTypingSpeed(50); // Speed up deletion
      } else {
        setTxt(fullTxt.substring(0, txt.length + 1));
        setTypingSpeed(150); // Normal typing speed
      }

      if (!isDeleting && txt === fullTxt) {
        // Finished typing word, wait before deleting
        setTypingSpeed(wait);
        setIsDeleting(true);
      } else if (isDeleting && txt === '') {
        // Finished deleting, move to next word
        setIsDeleting(false);
        setWordIndex(wordIndex + 1);
        setTypingSpeed(500); // Pause before typing next
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [txt, isDeleting, wordIndex, words, wait, typingSpeed]);

  return (
    <span className="inline-block min-h-[1.5em] text-blue-400 font-bold border-r-2 border-slate-400 pr-1 animate-pulse-cursor align-middle">
      {txt}
    </span>
  );
};

// --- Particle Background ---
const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = `rgba(59, 130, 246, ${Math.random() * 0.5})`; // Blueish
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      const numberOfParticles = Math.min(window.innerWidth * 0.08, 100); // Responsive count
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw connections
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.strokeStyle = `rgba(100, 116, 139, ${1 - distance / 100})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 opacity-70" />;
};

// --- 3D Tilt Card Component ---
const TiltCard = ({ children, className }) => {
  const [transform, setTransform] = useState('');
  const [transition, setTransition] = useState('transform 0.1s ease-out');

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -5; // Max 5deg rotation
    const rotateY = ((x - centerX) / centerX) * 5;

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    setTransition('none'); // Remove transition for instant follow
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setTransition('transform 0.5s ease-out'); // Smooth return
  };

  return (
    <div 
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition }}
    >
      {children}
    </div>
  );
};


// --- Main Components ---

const Navigation = ({ activeSection, isMenuOpen, setIsMenuOpen }) => {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/70 backdrop-blur-xl border-b border-white/5 text-slate-100 transition-all duration-300 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 font-bold text-xl tracking-tighter text-blue-400 hover:text-blue-300 transition-colors cursor-pointer group flex items-center gap-1">
            <span className="text-blue-500 group-hover:text-blue-400 transform group-hover:-translate-x-1 transition-transform">&lt;</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">Aasif</span>
            <span className="text-blue-500 group-hover:text-blue-400 transform group-hover:translate-x-1 transition-transform">/&gt;</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1 lg:space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 overflow-hidden group ${
                    activeSection === link.name.toLowerCase()
                      ? 'text-blue-400'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span className={`absolute inset-0 bg-blue-500/10 transform origin-left transition-transform duration-300 ${activeSection === link.name.toLowerCase() ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                  <span className="relative z-10">{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-slate-900/95 backdrop-blur-md border-b border-slate-800 ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                 activeSection === link.name.toLowerCase()
                  ? 'text-blue-400 bg-slate-800' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-20 pb-12 bg-slate-950 text-white relative overflow-hidden">
      
      {/* 3D Particle Background */}
      <ParticleBackground />

      {/* Gradient Orbs for Depth */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 text-center md:text-left pt-8 md:pt-0">
          <FadeInSection>
            <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-slate-800/50 rounded-full border border-blue-500/20 backdrop-blur-sm">
              Available for Hire
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-4 leading-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">Aasif</span>
            </h1>
            
            {/* FIXED: Improved Alignment for "I am a" and Typewriter */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-300 mb-6 h-auto min-h-[3rem] sm:min-h-0 flex flex-wrap items-center justify-center md:justify-start gap-2 leading-relaxed">
               <span>I am a</span>
               <Typewriter words={["Software Engineer", "Cloud/DevOps Enthusiast", "Full Stack Developer", "Backend Specialist", "RAG & Agentic AI Builder"]} />
            </h2>
            
            <p className="text-base sm:text-lg text-slate-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed border-l-4 border-blue-500/30 pl-4">
              With over 3 years of experience specializing in Java, Spring Boot, Angular, and React. 
              Building scalable microservices and robust full-stack solutions.
            </p>
            
            {/* FIXED: Buttons now stack and resize properly on mobile */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start w-full sm:w-auto px-4 sm:px-0">
              <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg font-bold transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-1 flex items-center justify-center gap-2 group relative overflow-hidden">
                <span className="absolute inset-0 w-full h-full bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 skew-x-12"></span>
                <Mail size={18} className="relative z-10 flex-shrink-0" /> <span className="relative z-10 whitespace-nowrap">Contact Me</span>
              </a>
              <a href="#experience" className="w-full sm:w-auto px-8 py-4 bg-slate-800/50 hover:bg-slate-700/50 text-white border border-slate-700 hover:border-slate-500 rounded-lg font-medium transition-all hover:-translate-y-1 flex items-center justify-center gap-2 backdrop-blur-md">
                <span className="whitespace-nowrap">View Work</span> <ChevronDown size={18} className="animate-bounce flex-shrink-0" />
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center md:justify-start space-x-6">
              {[
                { icon: Linkedin, href: "https://linkedin.com/in/aasifk99" },
                { icon: Mail, href: "mailto:aasifkhanm2k82a07@gmail.com" },
                { icon: Github, href: "https://github.com/aasif31461" }
              ].map((social, idx) => (
                <a 
                  key={idx} 
                  href={social.href} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-3 bg-slate-800/50 rounded-full text-slate-400 hover:text-white hover:bg-blue-600 transition-all duration-300 hover:scale-110 shadow-lg border border-slate-700 hover:border-blue-500"
                >
                  <social.icon size={22} />
                </a>
              ))}
            </div>
          </FadeInSection>
        </div>

        {/* 3D Floating Code Card */}
        <div className="w-full md:w-1/2 mt-12 md:mt-0 relative px-2 md:px-0 perspective-1000 hidden md:block">
          <FadeInSection delay={200}>
            <TiltCard className="bg-slate-900/80 rounded-xl border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl relative group">
              {/* Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-glow-red"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-glow-yellow"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-glow-green"></div>
                </div>
                <div className="text-xs text-slate-500 font-mono flex items-center gap-2">
                  <Terminal size={12} /> Profile.java
                </div>
              </div>
              
              {/* Code Content */}
              <div className="p-6 overflow-x-auto custom-scrollbar bg-slate-950/50">
                <pre className="text-sm font-mono leading-relaxed">
                  <code className="text-slate-300 block">
                    <span className="text-purple-400 font-bold">public class</span> <span className="text-yellow-300">SoftwareEngineer</span> {'{'} {'\n'}
                    {'\n'}
                    {'  '}name: <span className="text-green-400">"Aasif"</span>;{'\n'}
                    {'  '}role: <span className="text-green-400">"Full Stack Developer"</span>;{'\n'}
                    {'  '}experience: <span className="text-blue-400">3</span> + YEARS;{'\n'}
                    {'  '}stack: [<span className="text-orange-400">"Java"</span>, <span className="text-orange-400">"Spring Boot"</span>, <span className="text-cyan-400">"React"</span>];{'\n'}
                    {'\n'}
                    {'  '}<span className="text-slate-500">// Ready to deploy</span>{'\n'}
                    {'  '}<span className="text-purple-400">void</span> <span className="text-blue-300">buildFuture</span>() {'{'}{'\n'}
                    {'    '}this.innovate();{'\n'}
                    {'    '}this.scale(<span className="text-green-400">"Global"</span>);{'\n'}
                    {'  '}{'}'}{'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>
            </TiltCard>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

const ExperienceItem = ({ role, company, period, description, technologies }) => (
  <div className="mb-12 relative pl-8 border-l-2 border-slate-800 last:mb-0 group">
    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-950 border-2 border-blue-500 group-hover:bg-blue-400 group-hover:scale-150 transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
    
    <TiltCard className="bg-slate-900/40 p-6 rounded-2xl border border-white/5 hover:border-blue-500/30 hover:bg-slate-800/60 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/10 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
        <div>
          <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{role}</h3>
          <h4 className="text-lg text-slate-400 flex items-center gap-2 mt-1">
            <Briefcase size={16} className="text-blue-500" /> {company}
          </h4>
        </div>
        <span className="text-xs font-mono bg-blue-900/20 text-blue-300 px-3 py-1 rounded-full border border-blue-500/20 whitespace-nowrap w-fit">
          {period}
        </span>
      </div>
      
      <ul className="list-none space-y-3 text-slate-400 mb-6 text-sm leading-relaxed">
        {description.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 hover:text-slate-300 transition-colors">
            <span className="text-blue-500 mt-1.5 text-[10px] transform rotate-45">◆</span>
            {item}
          </li>
        ))}
      </ul>
      
      <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
        {technologies.map((tech) => (
          <span key={tech} className="px-3 py-1 text-xs font-medium text-slate-300 bg-slate-800/80 rounded-full border border-slate-700 hover:border-blue-500/50 hover:text-blue-300 transition-colors cursor-default">
            {tech}
          </span>
        ))}
      </div>
    </TiltCard>
  </div>
);

const Experience = () => {
  const experiences = [
    {
      role: 'Associate Software Engineer',
      company: 'Optum (Healthcare Tech)',
      period: '04/2024 - Present',
      description: [
        'Designed microservices with Spring Boot & Kafka, enabling event-driven systems.',
        'Optimized APIs with Redis caching, improving response times by 25%.',
        'Automated infrastructure using Docker, Kubernetes, Jenkins.',
        'Collaborated across teams to deliver front-end modules in Angular and React.',
        'Worked with Azure (Cosmos DB) and integrated data pipelines with Snowflake.'
      ],
      technologies: ['Spring Boot', 'Kafka', 'Redis', 'Docker', 'Kubernetes', 'Angular', 'React']
    },
    {
      role: 'Junior Software Engineer',
      company: 'Optum',
      period: '07/2022 - 03/2023',
      description: [
        'Built and maintained REST APIs using Java and Spring Boot.',
        'Implemented security logging best practices; supported cloud migration.',
        'Contributed to internal dashboards using Angular; explored React features.',
        'Learned DevOps practices including CI/CD pipelines.'
      ],
      technologies: ['Java', 'REST APIs', 'Spring Boot', 'Angular', 'CI/CD']
    },
    {
      role: 'Operations Intern',
      company: 'Flipkart & Uable',
      period: '08/2021 - 05/2022',
      description: [
        'Collaborated with technical and operations teams to drive workflow improvements.',
        'Supported process improvements in distributed systems for efficiency.'
      ],
      technologies: ['Operations', 'Process Improvement', 'Agile']
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden">
      {/* Background noise texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 inline-block">Work Experience</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full shadow-lg"></div>
          </div>
        </FadeInSection>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <FadeInSection key={index} delay={index * 100}>
              <ExperienceItem {...exp} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ title, type, period, description, tech, icon: Icon, link }) => (
  <TiltCard className="bg-slate-900/50 p-8 rounded-2xl border border-white/5 hover:border-blue-500/40 transition-all duration-300 shadow-xl hover:shadow-blue-900/20 h-full flex flex-col backdrop-blur-md group relative overflow-hidden">
    {/* Gradient Glow */}
    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all duration-500 group-hover:bg-blue-500/20"></div>

    <div className="flex justify-between items-start mb-6 relative z-10">
      <div className="p-3 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl text-blue-400 group-hover:text-white group-hover:from-blue-600 group-hover:to-indigo-600 transition-all duration-300 shadow-inner border border-white/5">
        <Icon size={28} />
      </div>
      {link && (
        <a href={link} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
          <ExternalLink size={20} />
        </a>
      )}
    </div>
    
    <div className="mb-6 flex-grow relative z-10">
      <h3 className="text-2xl font-bold text-slate-100 mb-2 group-hover:text-blue-400 transition-colors">{title}</h3>
      <div className="flex items-center gap-3 text-xs text-slate-400 font-mono mb-4 uppercase tracking-wider">
        <span className="px-2 py-0.5 bg-white/5 rounded">{type}</span>
        <span>•</span>
        <span>{period}</span>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>

    <div className="flex flex-wrap gap-2 mt-auto relative z-10">
      {tech.map((t) => (
        <span key={t} className="px-2.5 py-1 text-xs font-medium text-slate-300 bg-slate-800/80 rounded border border-slate-700">
          {t}
        </span>
      ))}
    </div>
  </TiltCard>
);

const Projects = () => {
  const projects = [
    {
      title: 'RLA Feedback App',
      type: 'Android App',
      period: '2020',
      description: 'Led a team of 6 to build a feedback app tested with 100+ participants. Implemented Firebase authentication, automated report mailing, and real-time visualization charts.',
      tech: ['Java', 'Android', 'Firebase', 'Google Script'],
      icon: Smartphone,
      link: '#'
    },
    {
      title: 'Portfolio Website',
      type: 'Web App',
      period: '2021',
      description: 'Designed and built a responsive personal portfolio with smooth navigation, custom animations, and styled components. Deployed to showcase skills and projects.',
      tech: ['React', 'Tailwind', 'Canvas API', 'Framer Motion'],
      icon: Globe,
      link: 'https://github.com/aasif31461'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Projects</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full shadow-lg mb-6"></div>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A selection of projects that demonstrate my ability to turn complex requirements into robust software solutions.
            </p>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <FadeInSection key={index} delay={index * 150}>
              <ProjectCard {...project} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillCard = ({ title, icon: Icon, skills }) => (
  <TiltCard className="bg-slate-900/40 p-6 rounded-2xl border border-white/5 hover:border-blue-500/40 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 h-full group relative overflow-hidden backdrop-blur-sm">
    <div className="flex items-center gap-4 mb-6">
      <div className="p-3 bg-slate-800/80 rounded-xl text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-md">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-bold text-slate-100">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span key={skill} className="px-3 py-1.5 text-xs font-medium bg-slate-800/50 text-slate-300 rounded-lg border border-white/5 hover:bg-blue-900/30 hover:text-blue-300 hover:border-blue-500/30 transition-all cursor-default">
          {skill}
        </span>
      ))}
    </div>
  </TiltCard>
);

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend Engineering',
      icon: Server,
      skills: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'Node.js', 'System Design']
    },
    {
      title: 'Frontend Development',
      icon: Code,
      skills: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML5/CSS3', 'Tailwind', 'Redux']
    },
    {
      title: 'Data Persistence',
      icon: Database,
      skills: ['PostgreSQL', 'MongoDB', 'CosmosDB', 'Redis', 'Snowflake', 'SQL', 'Hibernate']
    },
    {
      title: 'DevOps & Cloud',
      icon: Cloud,
      skills: ['Docker', 'Kubernetes', 'Jenkins', 'Git', 'CI/CD Pipelines', 'Kafka', 'Azure', 'Linux']
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Technical Proficiency</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              A comprehensive toolset honed over 3 years of building enterprise-grade applications.
            </p>
          </div>
        </FadeInSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <FadeInSection key={index} delay={index * 100}>
              <SkillCard {...category} />
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
};

const CertificationCard = ({ name, issuer }) => (
  <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/40 border border-white/5 hover:border-green-500/30 hover:bg-slate-800/60 transition-all duration-300 group">
    <div className="p-3 bg-green-500/10 text-green-400 rounded-lg group-hover:bg-green-500/20 transition-colors">
      <Award size={20} />
    </div>
    <div>
      <h4 className="font-bold text-slate-200 text-sm group-hover:text-green-400 transition-colors">{name}</h4>
      <p className="text-xs text-slate-500 uppercase tracking-wider mt-0.5">{issuer}</p>
    </div>
  </div>
);

const Education = () => {
  return (
    <section id="education" className="py-24 bg-slate-950 text-slate-100 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Education & Certifications</h2>
        </FadeInSection>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Education Column */}
          <div className="lg:col-span-2 space-y-6">
            <FadeInSection delay={100}>
              <div className="bg-slate-900/60 p-8 rounded-2xl border border-white/5 hover:border-blue-500/30 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-lg transition-all duration-300 relative overflow-hidden group">
                 <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                    <GraduationCap className="text-blue-500" size={28} /> Bachelor's in Computer Science
                  </h3>
                  <p className="text-slate-300 mt-2 text-lg font-medium">University of Delhi, India</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-slate-400">
                    <span className="text-green-400 font-bold">CGPA: 8.85/10</span>
                  </div>
                </div>
                <div className="mt-4 sm:mt-0 px-4 py-1.5 bg-slate-800 rounded-full text-sm text-slate-300 font-mono border border-slate-700">
                  2018 - 2021
                </div>
              </div>
            </FadeInSection>
            
            <FadeInSection delay={200}>
               <div className="bg-slate-900/40 p-6 rounded-2xl border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center opacity-80 hover:opacity-100 transition-all">
                <div className="pl-4">
                  <h3 className="text-lg font-bold text-slate-300">CBSE (Class XII)</h3>
                  <p className="text-slate-500 mt-1">Navyug School, New Delhi</p>
                </div>
                <div className="mt-2 sm:mt-0 px-4 py-1.5 bg-slate-800/50 rounded-full text-sm text-slate-500 font-mono">
                  2017
                </div>
              </div>
            </FadeInSection>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-1">
             <FadeInSection delay={300}>
                <div className="bg-slate-900/30 p-6 rounded-2xl border border-white/5 h-full">
                  <h3 className="text-lg font-bold text-slate-300 mb-6 flex items-center gap-2">
                    <Award size={18} className="text-green-500"/> Certifications
                  </h3>
                  <div className="space-y-4">
                    <CertificationCard name="Machine Learning" issuer="Stanford University" />
                    <CertificationCard name="Python for Data Science" issuer="IBM" />
                    <CertificationCard name="Vector Design" issuer="RLA, DU" />
                  </div>
                </div>
             </FadeInSection>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeInSection>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Let's Work Together</h2>
          <p className="text-slate-400 mb-12 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question about my stack, 
            or just want to say hi, I'll try my best to get back to you!
          </p>
        </FadeInSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-2xl mx-auto">
          <FadeInSection delay={100}>
            <a href="mailto:aasifkhanm2k82a07@gmail.com" className="group flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl border border-slate-800 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20 h-full backdrop-blur-sm">
              <div className="p-4 bg-blue-500/10 text-blue-400 rounded-full mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 shadow-lg">
                <Mail size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-100">Email Me</h3>
              <p className="text-slate-400 text-sm break-all font-mono opacity-80 group-hover:opacity-100 transition-opacity">aasifkhanm2k82a07@gmail.com</p>
            </a>
          </FadeInSection>
          
          <FadeInSection delay={200}>
            <a href="https://linkedin.com/in/aasifk99" target="_blank" rel="noreferrer" className="group flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl border border-slate-800 hover:border-blue-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20 h-full backdrop-blur-sm">
              <div className="p-4 bg-blue-500/10 text-blue-400 rounded-full mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 shadow-lg">
                <Linkedin size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-100">Connect</h3>
              <p className="text-slate-400 text-sm font-mono opacity-80 group-hover:opacity-100 transition-opacity">linkedin.com/in/aasifk99</p>
            </a>
          </FadeInSection>
        </div>
        
        <footer className="text-slate-500 text-sm pt-8 border-t border-white/5 flex flex-col items-center gap-4">
          <p className="flex items-center gap-2">
            Built with <span className="text-red-500">♥</span> using React, Tailwind & Canvas
          </p>
          <p className="text-xs text-slate-600">&copy; {new Date().getFullYear()} Aasif. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
};

// --- Main App Component ---

const App = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll spy & Back to top visibility
  useEffect(() => {
    const handleScroll = () => {
      // Back to top logic
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // Scroll Spy Logic
      const sections = ['about', 'experience', 'projects', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200; // Offset for better triggering

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans antialiased bg-slate-950 text-slate-200 selection:bg-blue-500 selection:text-white overflow-x-hidden">
      <Navigation 
        activeSection={activeSection} 
        isMenuOpen={isMenuOpen} 
        setIsMenuOpen={setIsMenuOpen} 
      />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3.5 rounded-full bg-blue-600/90 text-white shadow-lg shadow-blue-900/50 hover:bg-blue-500 transition-all duration-300 z-40 transform hover:scale-110 hover:-translate-y-1 backdrop-blur-sm border border-white/10 ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp size={24} />
      </button>

      {/* Global Styles for Animations */}
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(30, 41, 59, 0.5);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.5);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(59, 130, 246, 0.8);
        }
        @keyframes pulse-cursor {
          0%, 100% { border-color: rgba(148, 163, 184, 1); }
          50% { border-color: transparent; }
        }
        .animate-pulse-cursor {
          animation: pulse-cursor 1s step-end infinite;
        }
      `}</style>
    </div>
  );
};

export default App;