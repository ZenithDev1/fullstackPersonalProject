import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: 'info', text: 'Transmitting...' });

        try {
            const response = await fetch('http://localhost:8080/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });

            const data = await response.json();

            if (response.ok) {
                setStatus({ type: 'success', text: data.message || 'Transmission Successful.' });
                setForm({ name: '', email: '', message: '' });
            } else {
                setStatus({ type: 'error', text: data.email || data.message || 'Validation Failed.' });
            }
        } catch (err) {
            setStatus({ type: 'error', text: 'Server Offline. Please try later.' });
        }
    };

    return (
        <section id="contact" className="py-24 px-6 max-w-2xl mx-auto text-center">
            <div className="section-heading justify-center">
                <span className="font-mono text-emerald-400 text-xl">05.</span>
                <h2>Contact</h2>
            </div>
            
            <p className="text-slate-400 mb-12">I'm currently looking for internships! If you have a question or just want to say hi, I'll try my best to get back to you!</p>

            {status && (
                <div className={`mb-6 p-4 rounded-lg flex items-center justify-center gap-3 font-mono text-sm ${status.type === 'success' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-red-400/10 text-red-400'}`}>
                    {status.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                    {status.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-mono text-emerald-400">IDENTIFICATION</label>
                        <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-emerald-400 outline-none transition-colors" placeholder="Name" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-mono text-emerald-400">ENDPOINT</label>
                        <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-emerald-400 outline-none transition-colors" placeholder="Email" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-mono text-emerald-400">PAYLOAD</label>
                    <textarea required value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} rows={6} className="w-full bg-white/5 border border-white/10 p-4 rounded text-white focus:border-emerald-400 outline-none transition-colors resize-none" placeholder="Message content..." />
                </div>
                
                <button className="w-full py-4 border border-emerald-400 text-emerald-400 font-mono text-sm uppercase hover:bg-emerald-400/10 transition-all flex items-center justify-center gap-2">
                    <Send size={16} /> Say Hello
                </button>
            </form>

            <footer className="mt-32 text-xs font-mono text-slate-500">Built by Devendra with Spring Boot & React.</footer>
        </section>
    );
}