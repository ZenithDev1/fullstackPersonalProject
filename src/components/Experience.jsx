import React from 'react';

export default function Experience() {
    const experiences = [
        {
            company: "Eco Wrap",
            role: "Java Developer Intern",
            period: "June 2024 - Present",
            desc: "Focusing on backend architecture using Spring Boot, optimizing database queries, and integrating RESTful services for waste management solutions."
        },
        {
            company: "JP Morgan Chase & Co.",
            role: "Software Engineering Virtual Experience",
            period: "April 2024",
            desc: "Completed perspective modules in financial data visualization using Perspective and data analysis using Python tools."
        }
    ];

    return (
        <section id="experience" className="py-24 px-6 max-w-4xl mx-auto">
            <div className="section-heading">
                <span className="font-mono text-emerald-400 text-xl">02.</span>
                <h2>Experience</h2>
                <div className="h-[1px] bg-white/10 w-full"></div>
            </div>

            <div className="space-y-12">
                {experiences.map((exp, i) => (
                    <div key={i} className="relative pl-8 border-l border-emerald-400/30 group">
                        <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-emerald-400 group-hover:scale-150 transition-transform"></div>
                        <h3 className="text-xl font-bold text-slate-100">{exp.role} <span className="text-emerald-400 text-lg">@ {exp.company}</span></h3>
                        <p className="font-mono text-sm text-slate-500 mb-4">{exp.period}</p>
                        <p className="text-slate-400 leading-relaxed">{exp.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}