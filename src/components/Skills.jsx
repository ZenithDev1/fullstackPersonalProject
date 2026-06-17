import React from 'react';

export default function Skills() {
    const skills = [
        { category: "Languages", items: ["Java", "Python", "JavaScript", "SQL"] },
        { category: "Frameworks", items: ["Spring Boot", "React.js", "Node.js", "Tailwind CSS"] },
        { category: "Tools", items: ["Git", "Docker", "Postman", "AWS"] }
    ];

    return (
        <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
            <div className="section-heading">
                <span className="font-mono text-emerald-400 text-xl">03.</span>
                <h2>Technical Toolkit</h2>
                <div className="h-[1px] bg-white/10 w-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {skills.map((skill, i) => (
                    <div key={i} className="glass-card p-6 rounded-xl">
                        <h3 className="font-mono text-emerald-400 mb-6 uppercase tracking-widest text-sm">{skill.category}</h3>
                        <div className="flex flex-wrap gap-3">
                            {skill.items.map(item => (
                                <span key={item} className="px-3 py-1 bg-navy-900 border border-white/5 rounded text-slate-300 text-sm hover:text-emerald-400 hover:border-emerald-400/50 transition-all cursor-default">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}