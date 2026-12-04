import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2, XCircle } from 'lucide-react';
import Button from './ui/Button';
import { FORM_ENDPOINT } from '../data/site';

const Field = ({ id, label, textarea, className = '', ...props }) => (
    <div className={`relative ${className}`}>
        {textarea
            ? <textarea id={id} name={id} rows={4} placeholder={label} className="field resize-none" {...props} />
            : <input id={id} name={id} placeholder={label} className="field" {...props} />}
        <label htmlFor={id} className="field-label">{label}</label>
    </div>
);

const Chips = ({ label, options, value, onChange, multi = false }) => (
    <div className="sm:col-span-2">
        <p className="mb-2.5 text-sm font-semibold text-navy-800">{label}</p>
        <div className="flex flex-wrap gap-2">
            {options.map((o) => {
                const on = multi ? value.includes(o) : value === o;
                return (
                    <motion.button
                        key={o}
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => onChange(multi ? (on ? value.filter((x) => x !== o) : [...value, o]) : o)}
                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${on ? 'border-navy-900 bg-navy-900 text-white' : 'border-slate-line bg-white text-navy-800 hover:border-navy-900/30'}`}
                    >
                        {o}
                    </motion.button>
                );
            })}
        </div>
    </div>
);

const config = {
    hire: { type: 'Talent request', button: 'Send hiring brief' },
    project: { type: 'Project enquiry', button: 'Send message' },
};

/** Formspree form. kind: 'hire' | 'project'. */
const LeadForm = ({ kind = 'project' }) => {
    const blank = { name: '', email: '', phone: '', company: '', role: '', headcount: '', subject: '', message: '' };
    const [d, setD] = useState(blank);
    const [model, setModel] = useState('Not sure yet');
    const [topics, setTopics] = useState([]);
    const [busy, setBusy] = useState(false);
    const [status, setStatus] = useState(null);
    const on = (e) => setD((s) => ({ ...s, [e.target.id]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        setBusy(true); setStatus(null);
        const payload = kind === 'hire'
            ? { formType: config.hire.type, name: d.name, email: d.email, phone: d.phone, company: d.company, hiringModel: model, roles: d.role, headcount: d.headcount, message: d.message }
            : { formType: config.project.type, name: d.name, email: d.email, phone: d.phone, company: d.company, interests: topics.join(', '), subject: d.subject, message: d.message };
        try {
            const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
            if (res.ok) { setStatus('success'); setD(blank); setTopics([]); setTimeout(() => setStatus(null), 6000); }
            else setStatus('error');
        } catch (err) {
            console.error('Form submit failed', err);
            setStatus('error');
        } finally { setBusy(false); }
    };

    return (
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            {kind === 'hire'
                ? <Chips label="Hiring model" options={['Contract', 'Permanent', 'Project team', 'Delivery centre', 'Not sure yet']} value={model} onChange={setModel} />
                : <Chips label="I'm interested in" multi options={['Hiring talent', 'AI & Data', 'Cloud & DevOps', 'Product engineering', 'Modernisation', 'Cybersecurity', 'Other']} value={topics} onChange={setTopics} />}
            <Field id="name" label="Full name *" value={d.name} onChange={on} required disabled={busy} autoComplete="name" />
            <Field id="email" type="email" label="Work email *" value={d.email} onChange={on} required disabled={busy} autoComplete="email" />
            <Field id="phone" type="tel" label="Phone" value={d.phone} onChange={on} disabled={busy} autoComplete="tel" />
            <Field id="company" label="Company" value={d.company} onChange={on} disabled={busy} autoComplete="organization" />
            {kind === 'hire' ? (
                <>
                    <Field id="role" label="Role(s) needed *" value={d.role} onChange={on} required disabled={busy} />
                    <Field id="headcount" label="How many people?" value={d.headcount} onChange={on} disabled={busy} />
                    <Field id="message" textarea label="Skills, seniority, start date, location… *" value={d.message} onChange={on} required disabled={busy} className="sm:col-span-2" />
                </>
            ) : (
                <>
                    <Field id="subject" label="Subject *" value={d.subject} onChange={on} required disabled={busy} className="sm:col-span-2" />
                    <Field id="message" textarea label="How can we help? *" value={d.message} onChange={on} required disabled={busy} className="sm:col-span-2" />
                </>
            )}
            <AnimatePresence>
                {status && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden sm:col-span-2">
                        <div className={`flex items-center gap-3 rounded-xl p-4 text-sm font-semibold ${status === 'success' ? 'bg-teal-50 text-teal-700' : 'bg-red-50 text-red-600'}`}>
                            {status === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                            {status === 'success' ? "Thank you — we've received your message and will be in touch." : 'Something went wrong. Please try again or email us directly.'}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <div className="sm:col-span-2">
                <Button type="submit" variant="primary" size="lg" full disabled={busy} icon={busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}>
                    {busy ? 'Sending…' : config[kind].button}
                </Button>
            </div>
        </form>
    );
};

export default LeadForm;
