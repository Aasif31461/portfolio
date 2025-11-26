import React from 'react';
import { Menu, X } from 'lucide-react';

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
                                    className={`relative px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 overflow-hidden group ${activeSection === link.name.toLowerCase()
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
                className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-slate-900/95 backdrop-blur-md border-b border-slate-800 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                            className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${activeSection === link.name.toLowerCase()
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

export default Navigation;
