import React from 'react';
import { Server, Code, Database, Cloud } from 'lucide-react';
import FadeInSection from '../ui/FadeInSection';
import TiltCard from '../ui/TiltCard';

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

export default Skills;
