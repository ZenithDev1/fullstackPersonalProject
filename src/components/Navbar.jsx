import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Work', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-navy-950/80 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-2 group">
                    <Terminal className="text-emerald-400 group-hover:rotate-12 transition-transform" />
                    <span className="font-bold text-xl tracking-tight text-white uppercase">Devendra<span className="text-emerald-400">.</span></span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link, i) => (
                        <a key={link.name} href={link.href} className="nav-link">
                            <span className="text-emerald-400 mr-1">0{i+1}.</span> {link.name}
                        </a>
                    ))}
                    <button className="px-5 py-2 border border-emerald-400 text-emerald-400 rounded hover:bg-emerald-400/10 transition-all font-mono text-xs">Resume</button>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-emerald-400" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-navy-900 border-b border-white/5 flex flex-col items-center py-10 gap-6 animate-in fade-in slide-in-from-top-4">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-lg font-mono text-slate-300">{link.name}</a>
                    ))}
                </div>
            )}
        </nav>
    );
}