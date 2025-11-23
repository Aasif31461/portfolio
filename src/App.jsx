import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  FileText, 
  Server, 
  Code, 
  Database, 
  Cloud, 
  Terminal, 
  ExternalLink,
  Menu,
  X,
  ChevronDown,
  Briefcase,
  GraduationCap,
  ArrowUp
} from 'lucide-react';

// --- Utility Components ---

const FadeInSection = ({ children, delay = 0 }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      });
    });
    
    const currentElement = domRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }
    
    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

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

// --- Main Components ---

const Navigation = ({ activeSection, isMenuOpen, setIsMenuOpen }) => {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800 text-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 font-bold text-xl tracking-tighter text-blue-400 hover:text-blue-300 transition-colors cursor-pointer">
            &lt;Aasif /&gt;
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1 lg:space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    activeSection === link.name.toLowerCase()
                      ? 'text-blue-400 bg-slate-800/60 shadow-inner shadow-blue-500/10'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800 hover:-translate-y-0.5'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-slate-900 border-b border-slate-800 ${
          isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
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
      {/* Dynamic Background decoration */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-purple-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-indigo-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 text-center md:text-left pt-8 md:pt-0">
          <FadeInSection>
            <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-900/20 rounded-full border border-blue-800/50 backdrop-blur-sm">
              Available for Opportunities
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 leading-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 animate-gradient">Aasif</span>
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-300 mb-6 h-16 sm:h-auto">
              Software Engineer & <br className="sm:hidden"/>Full Stack Developer
            </h2>
            <p className="text-base sm:text-lg text-slate-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              With over 3 years of experience specializing in Java, Spring Boot, Angular, and React. 
              I build scalable microservices and robust full-stack solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start w-full sm:w-auto">
              <a href="#contact" className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-1 flex items-center justify-center gap-2">
                <Mail size={18} /> Contact Me
              </a>
              <a href="#experience" className="px-8 py-3.5 bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-700 hover:border-slate-600 rounded-lg font-medium transition-all hover:-translate-y-1 flex items-center justify-center gap-2 backdrop-blur-sm">
                View Work <ChevronDown size={18} />
              </a>
            </div>

            <div className="mt-8 flex items-center justify-center md:justify-start space-x-8">
              <a href="https://linkedin.com/in/aasifk99" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors hover:scale-110 transform duration-200" aria-label="LinkedIn">
                <Linkedin size={28} />
              </a>
              <a href="mailto:aasifkhanm2k82a07@gmail.com" className="text-slate-400 hover:text-blue-400 transition-colors hover:scale-110 transform duration-200" aria-label="Email">
                <Mail size={28} />
              </a>
              <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors hover:scale-110 transform duration-200" aria-label="GitHub">
                <Github size={28} />
              </a>
            </div>
          </FadeInSection>
        </div>

        {/* Code Snippet Visual */}
        <div className="w-full md:w-1/2 mt-8 md:mt-0 relative px-2 md:px-0">
          <FadeInSection delay={200}>
            <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-2xl overflow-hidden transform md:rotate-1 hover:rotate-0 transition-all duration-500 hover:shadow-blue-900/20 group">
              <div className="flex items-center px-4 py-3 bg-slate-800 border-b border-slate-700">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 group-hover:bg-red-400 transition-colors"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500 group-hover:bg-yellow-400 transition-colors"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500 group-hover:bg-green-400 transition-colors"></div>
                </div>
                <div className="ml-4 text-xs text-slate-400 font-mono flex items-center gap-2">
                  <Terminal size={12} /> Profile.java
                </div>
              </div>
              <div className="p-4 sm:p-6 overflow-x-auto custom-scrollbar">
                <pre className="text-xs sm:text-sm font-mono leading-relaxed">
                  <code className="text-slate-300 block min-w-max">
                    <span className="text-purple-400">class</span> <span className="text-yellow-300">SoftwareEngineer</span> {'{'} {'\n'}
                    {'  '}name: <span className="text-green-400">"Aasif"</span>;{'\n'}
                    {'  '}role: <span className="text-green-400">"Full Stack Developer"</span>;{'\n'}
                    {'  '}experience: <span className="text-blue-400">3</span> + YEARS;{'\n'}
                    {'  '}stack: [<span className="text-green-400">"Java"</span>, <span className="text-green-400">"Spring Boot"</span>, <span className="text-green-400">"React"</span>];{'\n'}
                    {'\n'}
                    {'  '}<span className="text-purple-400">void</span> <span className="text-blue-300">buildScalableSystems</span>() {'{'}{'\n'}
                    {'    '}System.out.println(<span className="text-green-400">"Optimizing APIs..."</span>);{'\n'}
                    {'    '}this.deployTo(<span className="text-green-400">"Azure"</span>);{'\n'}
                    {'  '}{'}'}{'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

const ExperienceItem = ({ role, company, period, description, technologies }) => (
  <div className="mb-12 relative pl-8 border-l-2 border-slate-800 last:mb-0 group">
    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-blue-500 group-hover:bg-blue-500 group-hover:scale-125 transition-all duration-300"></div>
    
    <div className="bg-slate-900/50 p-5 sm:p-6 rounded-xl border border-slate-800 hover:border-blue-500/30 hover:bg-slate-800/80 transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/10 hover:-translate-y-1">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-2">
        <h3 className="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{role}</h3>
        <span className="text-xs sm:text-sm text-blue-400 font-mono bg-blue-900/10 px-2 py-1 rounded border border-blue-900/20 whitespace-nowrap w-fit">
          {period}
        </span>
      </div>
      
      <h4 className="text-base sm:text-lg text-slate-300 mb-4 flex items-center gap-2 font-medium">
        <Briefcase size={16} className="text-slate-500" /> {company}
      </h4>
      
      <ul className="list-disc list-inside space-y-2 text-slate-400 mb-6 text-sm leading-relaxed marker:text-slate-600">
        {description.map((item, idx) => (
          <li key={idx} className="hover:text-slate-300 transition-colors">{item}</li>
        ))}
      </ul>
      
      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/50">
        {technologies.map((tech) => (
          <span key={tech} className="px-2.5 py-1 text-xs font-medium text-slate-300 bg-slate-800 rounded-full border border-slate-700 hover:border-blue-500/50 hover:text-blue-300 transition-colors cursor-default">
            {tech}
          </span>
        ))}
      </div>
    </div>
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
    <section id="experience" className="py-20 sm:py-24 bg-slate-950 text-slate-100 border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Work Experience</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>
        </FadeInSection>
        
        <div className="space-y-4">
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

const SkillCard = ({ title, icon: Icon, skills }) => (
  <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 h-full group hover:-translate-y-2">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-3 bg-slate-800 rounded-lg text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold text-slate-100">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span key={skill} className="px-3 py-1 text-sm bg-slate-800 text-slate-300 rounded-lg border border-slate-700 hover:bg-slate-700 hover:text-blue-300 hover:border-blue-500/30 transition-all cursor-default">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend',
      icon: Server,
      skills: ['Java', 'Spring Boot', 'Microservices', 'REST APIs', 'Node.js']
    },
    {
      title: 'Frontend',
      icon: Code,
      skills: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind']
    },
    {
      title: 'Database',
      icon: Database,
      skills: ['PostgreSQL', 'MongoDB', 'CosmosDB', 'Redis', 'Snowflake', 'SQL']
    },
    {
      title: 'DevOps & Tools',
      icon: Cloud,
      skills: ['Docker', 'Kubernetes', 'Jenkins', 'Git', 'CI/CD', 'Kafka', 'Azure']
    }
  ];

  return (
    <section id="skills" className="py-20 sm:py-24 bg-slate-900 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Technical Skills</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              A comprehensive toolset honed over 3 years of building enterprise-grade applications.
            </p>
          </div>
        </FadeInSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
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

const Education = () => {
  return (
    <section id="education" className="py-20 sm:py-24 bg-slate-950 text-slate-100 border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Education</h2>
        </FadeInSection>
        
        <div className="space-y-6">
          <FadeInSection delay={100}>
            <div className="bg-slate-900/80 p-6 sm:p-8 rounded-2xl border border-slate-800 hover:border-blue-500/50 flex flex-col md:flex-row justify-between items-start md:items-center shadow-lg hover:shadow-blue-900/20 transition-all duration-300 group">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3 group-hover:text-blue-400 transition-colors">
                  <GraduationCap className="text-blue-500" size={28} /> Bachelor's in Computer Science
                </h3>
                <p className="text-slate-400 mt-2 text-lg ml-0 md:ml-10">University of Delhi, India</p>
              </div>
              <div className="mt-4 md:mt-0 px-4 py-2 bg-slate-800 rounded-full text-sm text-slate-300 font-mono border border-slate-700 ml-0 md:ml-10">
                2018 - 2021
              </div>
            </div>
          </FadeInSection>
          
          <FadeInSection delay={200}>
            <div className="bg-slate-900/40 p-6 sm:p-8 rounded-2xl border border-slate-800 hover:border-slate-600 flex flex-col md:flex-row justify-between items-start md:items-center shadow-md transition-all duration-300 opacity-80 hover:opacity-100">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-200 ml-0 md:ml-10">CBSE (Class XII)</h3>
                <p className="text-slate-500 mt-2 ml-0 md:ml-10">Navyug School, New Delhi</p>
              </div>
              <div className="mt-4 md:mt-0 px-4 py-2 bg-slate-800/50 rounded-full text-sm text-slate-400 font-mono border border-slate-700/50 ml-0 md:ml-10">
                2017
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-slate-900 text-slate-100 relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeInSection>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">Get In Touch</h2>
          <p className="text-slate-400 mb-12 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question about my stack, 
            or just want to say hi, I'll try my best to get back to you!
          </p>
        </FadeInSection>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <FadeInSection delay={100}>
            <a href="mailto:aasifkhanm2k82a07@gmail.com" className="group flex flex-col items-center justify-center p-8 bg-slate-950/50 rounded-2xl border border-slate-800 hover:border-blue-500 hover:bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-900/20 h-full">
              <div className="p-4 bg-blue-900/20 text-blue-400 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Mail size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-100">Email Me</h3>
              <p className="text-slate-400 text-sm break-all font-mono">aasifkhanm2k82a07@gmail.com</p>
            </a>
          </FadeInSection>
          
          <FadeInSection delay={200}>
            <a href="https://linkedin.com/in/aasifk99" target="_blank" rel="noreferrer" className="group flex flex-col items-center justify-center p-8 bg-slate-950/50 rounded-2xl border border-slate-800 hover:border-blue-500 hover:bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-900/20 h-full">
              <div className="p-4 bg-blue-900/20 text-blue-400 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                <Linkedin size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-100">Connect</h3>
              <p className="text-slate-400 text-sm font-mono">linkedin.com/in/aasifk99</p>
            </a>
          </FadeInSection>
        </div>
        
        <footer className="text-slate-500 text-sm pt-8 border-t border-slate-800 flex flex-col items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Aasif. Built with React & Tailwind.</p>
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
      const sections = ['about', 'experience', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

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
        <Skills />
        <Education />
        <Contact />
      </main>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-500 transition-all duration-300 z-40 transform hover:scale-110 ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default App;