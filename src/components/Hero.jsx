import React from 'react';
import { Award, GraduationCap, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
    return (
        <section id="about" className="min-h-screen flex flex-col justify-center px-6 max-w-5xl mx-auto pt-20">
            <div className="space-y-5">
                <p className="font-mono text-emerald-400 animate-in fade-in slide-in-from-bottom-3 duration-500">Hi, my name is</p>
                <h1 className="text-5xl md:text-8xl font-black text-slate-100 tracking-tight">
                    Devendra.
                </h1>
                <h2 className="text-4xl md:text-7xl font-bold text-slate-400 leading-none">
                    I build robust backend systems.
                </h2>
                <p className="max-w-xl text-slate-400 text-lg leading-relaxed pt-4">
                    Computer Science Engineering student at <span className="text-emerald-400 font-medium">Poornima University</span>. 
                    Passionate about architecting scalable Java-based solutions and crafting seamless user interfaces.
                </p>

                <div className="flex flex-wrap gap-4 pt-8">
                    <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm font-mono">
                        <Award className="text-emerald-400" size={18} /> HackerRank Java Gold
                    </div>
                    <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm font-mono">
                        <GraduationCap className="text-emerald-400" size={18} /> B.Tech CSE Student
                    </div>
                </div>

                <div className="flex gap-6 pt-10">
                    <Github className="text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors" />
                    <Linkedin className="text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors" />
                    <Mail className="text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors" />
                </div>
            </div>
        </section>
    );
}