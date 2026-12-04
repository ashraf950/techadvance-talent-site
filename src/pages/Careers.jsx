import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Briefcase, Clock, MapPin, Lightbulb, TrendingUp, Globe2, Send, Search } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/ui/SectionTitle';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import { jobs, EMAIL } from '../data/site';

const perks = [
    { icon: Lightbulb, t: 'Your ideas count', d: 'Every voice matters — creativity meets AI and technology here.' },
    { icon: TrendingUp, t: 'Grow every day', d: 'New technologies, new challenges and people who help you learn.' },
    { icon: Globe2, t: 'Global exposure', d: 'Work with clients and colleagues across India and Europe.' },
];

const applyLink = (title) => `mailto:${EMAIL}?subject=${encodeURIComponent(`Application — ${title}`)}&body=${encodeURIComponent('Hi TAGS team,\n\nPlease find my CV attached for the role above.\n\nName:\nPhone:\nCurrent location:\nNotice period:\n')}`;

const Careers = () => {
    const teams = useMemo(() => ['All', ...new Set(jobs.map((j) => j.team))], []);
    const [team, setTeam] = useState('All');
    const [q, setQ] = useState('');
    const list = jobs.filter((j) => (team === 'All' || j.team === team) && j.title.toLowerCase().includes(q.toLowerCase()));

    return (
        <>
            <PageHero crumb="Careers" title="Build your career with TAGS." sub="We're building more than technology — we're building a team of thinkers, doers and innovators.">
                <Button href="#roles" size="lg" icon={<ArrowDown className="h-5 w-5" />}>{`View ${jobs.length} open roles`}</Button>
            </PageHero>

            <section className="wrap grid gap-4 pb-16 md:grid-cols-3">
                {perks.map((p, i) => (
                    <Reveal key={p.t} delay={i * 0.08}>
                        <div className="h-full rounded-3xl border border-slate-line bg-white p-7 shadow-card">
                            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-50"><p.icon className="h-5 w-5 text-gold-600" /></span>
                            <h3 className="mt-6 text-2xl font-extrabold">{p.t}</h3>
                            <p className="mt-2 text-slate-mute">{p.d}</p>
                        </div>
                    </Reveal>
                ))}
            </section>

            <section id="roles" className="wrap scroll-mt-24 py-16">
                <SectionTitle eyebrow="Open positions" title="Find your next role." />
                <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap gap-2">
                        {teams.map((t) => (
                            <button key={t} onClick={() => setTeam(t)} className={`relative rounded-full px-4 py-2 text-sm font-bold transition-colors ${team === t ? 'text-white' : 'text-navy-800 hover:text-navy-900'}`}>
                                {team === t && <motion.span layoutId="team-pill" className="absolute inset-0 rounded-full bg-navy-900" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
                                <span className="relative">{t}</span>
                            </button>
                        ))}
                    </div>
                    <label className="flex items-center gap-2 rounded-full border border-slate-line bg-white px-4 py-2.5 shadow-card lg:w-80">
                        <Search className="h-4 w-4 text-slate-mute" />
                        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search roles…" className="w-full bg-transparent text-sm outline-none" aria-label="Search roles" />
                    </label>
                </div>

                <motion.div layout className="mt-8 space-y-3">
                    <AnimatePresence mode="popLayout">
                        {list.map((j) => (
                            <motion.div key={j.title} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }}>
                                <a href={applyLink(j.title)} data-cursor-label="Apply" className="group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-slate-line bg-white p-6 shadow-card sm:p-7 md:flex-row md:items-center md:justify-between">
                                    <span className="absolute inset-y-0 left-0 w-1.5 bg-teal transition-all duration-500 group-hover:w-full group-hover:bg-navy-900" />
                                    <div className="relative pl-3">
                                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-700 transition-colors group-hover:text-teal">{j.team}</span>
                                        <h3 className="mt-1 text-2xl font-extrabold transition-colors group-hover:text-white">{j.title}</h3>
                                    </div>
                                    <div className="relative flex flex-wrap items-center gap-2">
                                        {[[Briefcase, j.exp], [MapPin, j.location], [Clock, j.type]].map(([Icon, v]) => (
                                            <span key={v} className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1.5 text-sm font-semibold text-navy-800 transition-colors group-hover:bg-white/10 group-hover:text-white">
                                                <Icon className="h-3.5 w-3.5" /> {v}
                                            </span>
                                        ))}
                                        <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-navy-900 px-4 py-2 text-sm font-bold text-white transition-colors group-hover:bg-teal">
                                            Apply <ArrowUpRight className="h-4 w-4" />
                                        </span>
                                    </div>
                                </a>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {list.length === 0 && <p className="rounded-3xl border border-dashed border-slate-line p-10 text-center text-slate-mute">No roles match your search — send us your CV below.</p>}
                </motion.div>

                <Reveal className="mt-12">
                    <div className="relative overflow-hidden rounded-[28px] bg-navy-900 p-8 text-white sm:p-12">
                        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal/30 blur-3xl" />
                        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                            <div>
                                <h3 className="text-3xl font-extrabold">Don&apos;t see a perfect fit?</h3>
                                <p className="mt-2 max-w-xl text-white/70">We&apos;re always looking for talented people. Send us your CV and we&apos;ll keep you in mind for future roles and client opportunities.</p>
                            </div>
                            <Button href={applyLink('General application')} variant="teal" icon={<Send className="h-4 w-4" />}>Send your CV</Button>
                        </div>
                    </div>
                </Reveal>
            </section>
        </>
    );
};

export default Careers;
