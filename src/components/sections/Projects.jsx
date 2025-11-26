import React from 'react';
import { ExternalLink, Smartphone, Globe, Code } from 'lucide-react';
import FadeInSection from '../ui/FadeInSection';
import TiltCard from '../ui/TiltCard';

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
            title: 'Omnitools',
            type: 'Open Source',
            period: '2024',
            description: 'A comprehensive collection of developer tools and utilities. Designed to streamline daily workflows and improve productivity.',
            tech: ['React', 'Node.js', 'Tooling'],
            icon: Code,
            link: 'https://aasif31461.github.io/omnitools/'
        },
        {
            title: 'Portfolio Website',
            type: 'Web App',
            period: '2021',
            description: 'Designed and built a responsive personal portfolio with smooth navigation, custom animations, and styled components. Deployed to showcase skills and projects.',
            tech: ['React', 'Tailwind', 'Canvas API', 'Framer Motion'],
            icon: Globe,
            link: 'https://github.com/aasif31461'
        },
        {
            title: 'RLA Feedback App',
            type: 'Android App',
            period: '2020',
            description: 'Led a team of 6 to build a feedback app tested with 100+ participants. Implemented Firebase authentication, automated report mailing, and real-time visualization charts.',
            tech: ['Java', 'Android', 'Firebase', 'Google Script'],
            icon: Smartphone,
            link: '#'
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

export default Projects;
