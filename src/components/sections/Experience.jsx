import React from 'react';
import { Briefcase } from 'lucide-react';
import FadeInSection from '../ui/FadeInSection';
import TiltCard from '../ui/TiltCard';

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

export default Experience;
