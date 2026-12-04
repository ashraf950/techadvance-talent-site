import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { faqs, EMAIL } from '../../data/site';

const Faq = () => {
    const [open, setOpen] = useState(0);
    return (
        <section className="relative py-24 sm:py-32">
            <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
                <div>
                    <SectionTitle eyebrow="FAQ" title="Questions, answered." sub="Can't find what you're looking for? Our team is happy to help." />
                    <div className="mt-8"><Button href={`mailto:${EMAIL}`} variant="outline">Email us</Button></div>
                </div>
                <div className="space-y-3">
                    {faqs.map((f, i) => {
                        const on = open === i;
                        return (
                            <motion.div key={f.q} layout initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${on ? 'border-navy-900 bg-white shadow-card' : 'border-slate-line bg-white/60 hover:bg-white'}`}>
                                <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 p-6 text-left">
                                    <span className="font-display text-lg font-bold">{f.q}</span>
                                    <motion.span animate={{ rotate: on ? 45 : 0 }} className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors ${on ? 'bg-teal text-white' : 'bg-navy-50 text-navy-900'}`}>
                                        <Plus className="h-4 w-4" />
                                    </motion.span>
                                </button>
                                <AnimatePresence initial={false}>
                                    {on && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                                            <p className="px-6 pb-6 leading-relaxed text-slate-mute">{f.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Faq;
