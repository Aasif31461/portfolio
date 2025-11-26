import React from 'react';
import { Mail, Linkedin } from 'lucide-react';
import FadeInSection from '../ui/FadeInSection';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-slate-950 text-slate-100 relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-20 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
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

export default Contact;
