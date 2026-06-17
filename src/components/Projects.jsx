import React from 'react';
import { ExternalLink, Github, Folder } from 'lucide-react';

export default function Projects() {
    const projects = [
        {
            title: "Resume-Based Interview Bot",
            tech: ["Next.js", "Gemini API", "PostgreSQL", "Docker"],
            desc: "An AI-powered interview simulation platform that parses resumes to generate custom behavioral and technical interview questions."
        },
        {
            title: "Secure Banking System",
            tech: ["Java", "Spring Boot", "MySQL", "Spring Security"],
            desc: "A full-stack banking portal featuring AES encryption for credentials, transaction tracking, and inter-account transfers."
        }
    ];

    return (
        <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
            <div className="section-heading">
                <span className="font-mono text-emerald-400 text-xl">04.</span>
                <h2>Some Things I've Built</h2>
                <div className="h-[1px] bg-white/10 w-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((project, i) => (
                    <div key={i} className="glass-card p-8 rounded-xl flex flex-col group h-full">
                        <div className="flex justify-between items-center mb-6">
                            <Folder className="text-emerald-400" size={36} />
                            <div className="flex gap-4">
                                <Github className="hover:text-emerald-400 cursor-pointer" size={20} />
                                <ExternalLink className="hover:text-emerald-400 cursor-pointer" size={20} />
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-100 group-hover:text-emerald-400 transition-colors mb-4">{project.title}</h3>
                        <p className="text-slate-400 mb-8 flex-grow">{project.desc}</p>
                        <div className="flex flex-wrap gap-4 mt-auto">
                            {project.tech.map(t => (
                                <span key={t} className="text-xs font-mono text-slate-400 uppercase">{t}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}