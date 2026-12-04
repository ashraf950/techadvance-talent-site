import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import { comparison } from '../../data/site';

/** Toggle between "traditional hiring" and "with TAGS" — rows morph in place. */
const Compare = () => {
    const [tags, setTags] = useState(true);
    return (
        <section className="relative py-24 sm:py-32">
            <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:items-center">
                <div>
                    <SectionTitle eyebrow="Why TAGS" title="Hiring, without the headaches." sub="Flip the switch to see the difference a specialist talent partner makes." />
                    <div className="mt-10 inline-flex rounded-full border border-slate-line bg-white p-1.5 shadow-card">
                        {[['Traditional hiring', false], ['With TAGS', true]].map(([l, v]) => (
                            <button key={l} onClick={() => setTags(v)} className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${tags === v ? 'text-white' : 'text-navy-800'}`}>
                                {tags === v && <motion.span layoutId="cmp-pill" className={`absolute inset-0 rounded-full ${v ? 'bg-teal' : 'bg-navy-900'}`} transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
                                <span className="relative">{l}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div layout className={`overflow-hidden rounded-[28px] border p-2 transition-colors duration-500 ${tags ? 'border-teal/30 bg-teal-50' : 'border-slate-line bg-white'}`}>
                    {comparison.map(([k, before, after], i) => (
                        <div key={k} className={`flex items-center gap-4 rounded-2xl px-5 py-4 ${i % 2 === 0 ? 'bg-white/70' : ''}`}>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={String(tags)}
                                    initial={{ scale: 0, rotate: -90 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    exit={{ scale: 0, rotate: 90 }}
                                    transition={{ delay: i * 0.05, type: 'spring', stiffness: 300, damping: 18 }}
                                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${tags ? 'bg-teal text-white' : 'bg-red-50 text-red-500'}`}
                                >
                                    {tags ? <Check className="h-4 w-4" strokeWidth={3} /> : <X className="h-4 w-4" strokeWidth={3} />}
                                </motion.span>
                            </AnimatePresence>
                            <div className="min-w-0 flex-1">
                                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-mute">{k}</p>
                                <div className="relative h-7 overflow-hidden">
                                    <AnimatePresence mode="wait" initial={false}>
                                        <motion.p
                                            key={String(tags)}
                                            initial={{ y: 24, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: -24, opacity: 0 }}
                                            transition={{ delay: i * 0.05, duration: 0.35 }}
                                            className={`truncate text-[17px] font-bold ${tags ? 'text-navy-900' : 'text-slate-mute line-through decoration-red-300'}`}
                                        >
                                            {tags ? after : before}
                                        </motion.p>
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Compare;
