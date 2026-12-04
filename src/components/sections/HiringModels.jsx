import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ArrowUpRight, Target } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { hiringModels } from '../../data/site';
import { ease } from '../../lib/motion';

const DURATION = 7000;

/** Auto-advancing tabs (story-style progress bars); pauses on hover. */
const HiringModels = () => {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused) return;
        const t = setTimeout(() => setActive((a) => (a + 1) % hiringModels.length), DURATION);
        return () => clearTimeout(t);
    }, [active, paused]);

    const m = hiringModels[active];

    return (
        <section className="relative py-24 sm:py-32">
            <div className="wrap">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <SectionTitle eyebrow="Hiring models" title="Four ways to grow your team." sub="Pick the engagement that fits the moment — and switch as your needs change." />
                    <Button to="/hire-talent" variant="outline" icon={<ArrowUpRight className="h-4 w-4" />}>Compare models</Button>
                </div>

                <div className="mt-14 grid gap-6 lg:grid-cols-[380px_1fr]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
                    <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                        {hiringModels.map((h, i) => {
                            const on = i === active;
                            return (
                                <button
                                    key={h.id}
                                    onClick={() => setActive(i)}
                                    className={`relative min-w-[240px] overflow-hidden rounded-2xl border p-5 text-left transition-all duration-500 lg:min-w-0 ${on ? 'border-navy-900 bg-navy-900 text-white shadow-navy' : 'border-slate-line bg-white hover:border-navy-900/25'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`grid h-10 w-10 place-items-center rounded-xl transition-colors ${on ? 'bg-teal text-white' : 'bg-navy-50 text-navy-800'}`}>
                                            <h.icon className="h-5 w-5" />
                                        </span>
                                        <div>
                                            <p className="font-display text-[17px] font-bold">{h.title}</p>
                                            <p className={`text-[13px] ${on ? 'text-white/65' : 'text-slate-mute'}`}>{h.tagline}</p>
                                        </div>
                                    </div>
                                    <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                                        {on && (
                                            <motion.span
                                                key={`${active}-${paused}`}
                                                initial={{ width: 0 }}
                                                animate={{ width: paused ? '0%' : '100%' }}
                                                transition={{ duration: paused ? 0 : DURATION / 1000, ease: 'linear' }}
                                                className="block h-full bg-teal"
                                            />
                                        )}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative min-h-[440px] overflow-hidden rounded-[28px] border border-slate-line bg-white p-8 shadow-card sm:p-12">
                        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal-50 blur-2xl" />
                        <AnimatePresence mode="wait">
                            <motion.div key={m.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.5, ease }} className="relative grid gap-10 md:grid-cols-[1fr_200px]">
                                <div>
                                    <span className="font-mono text-sm text-teal-700">0{active + 1} / 0{hiringModels.length}</span>
                                    <h3 className="mt-3 text-4xl font-extrabold sm:text-5xl">{m.title}</h3>
                                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-mute">{m.desc}</p>
                                    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                                        {m.points.map((p, k) => (
                                            <motion.li key={p} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + k * 0.08 }} className="flex items-center gap-3 font-semibold text-navy-800">
                                                <span className="grid h-6 w-6 place-items-center rounded-full bg-teal text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                                                {p}
                                            </motion.li>
                                        ))}
                                    </ul>
                                    <div className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gold-50 px-4 py-3 text-sm">
                                        <Target className="h-4 w-4 text-gold-600" />
                                        <span className="font-semibold text-navy-900">Best for:</span>
                                        <span className="text-navy-800">{m.best}</span>
                                    </div>
                                </div>
                                <div className="relative hidden md:block">
                                    <motion.div initial={{ scale: 0.6, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 140, damping: 14 }} className="grid aspect-square w-full place-items-center rounded-[32px] bg-navy-900 shadow-navy">
                                        <m.icon className="h-20 w-20 text-teal" strokeWidth={1.4} />
                                    </motion.div>
                                    <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-2xl border-4 border-white bg-gold" />
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HiringModels;
