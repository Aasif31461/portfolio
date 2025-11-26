import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import FadeInSection from '../ui/FadeInSection';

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
                                    <Award size={18} className="text-green-500" /> Certifications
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

export default Education;
