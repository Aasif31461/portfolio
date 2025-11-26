import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

// Sections
import Navigation from './components/sections/Navigation';
import Hero from './components/sections/Hero';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Education from './components/sections/Education';
import Contact from './components/sections/Contact';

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
        className={`fixed bottom-8 right-8 p-3.5 rounded-full bg-blue-600/90 text-white shadow-lg shadow-blue-900/50 hover:bg-blue-500 transition-all duration-300 z-40 transform hover:scale-110 hover:-translate-y-1 backdrop-blur-sm border border-white/10 ${showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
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