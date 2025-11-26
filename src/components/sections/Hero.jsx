import React from 'react';
import { Mail, ChevronDown, Linkedin, Github, Terminal } from 'lucide-react';
import FadeInSection from '../ui/FadeInSection';
import Typewriter from '../ui/Typewriter';
import ParticleBackground from '../ui/ParticleBackground';
import TiltCard from '../ui/TiltCard';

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

export default Hero;
