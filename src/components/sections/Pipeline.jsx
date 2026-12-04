import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessagesSquare, Radar, ClipboardCheck, ListChecks, Rocket } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import { hiringSteps } from '../../data/site';

const icons = [MessagesSquare, Radar, ClipboardCheck, ListChecks, Rocket];
const DOTS = 26;

/**
 * Hiring pipeline: particles flow left→right; most drop out at the screening
 * stages and only a few reach "Onboard" — a visual of a filtered shortlist.
 */
const Flow = () => {
    const dots = Array.from({ length: DOTS }, (_, i) => {
        const survives = i % 5 === 0;
        const drop = 0.35 + ((i * 37) % 30) / 100; // where non-survivors fade (35–65%)
        return { i, survives, drop, lane: ((i * 53) % 9) - 4, delay: (i * 0.37) % 8 };
    });
    return (
        <div className="relative h-24">
            <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-navy-100 via-teal-100 to-gold-100" />
            {dots.map((d) => (
                <motion.span
                    key={d.i}
                    className={`absolute top-1/2 h-2.5 w-2.5 rounded-full ${d.survives ? 'bg-gold shadow-[0_0_12px_2px_rgba(242,179,61,.6)]' : 'bg-teal'}`}
                    style={{ marginTop: d.lane * 4 - 5 }}
                    initial={{ left: '0%', opacity: 0 }}
                    animate={d.survives
                        ? { left: ['0%', '100%'], opacity: [0, 1, 1, 1, 0], scale: [0.8, 1, 1, 1.4, 1] }
                        : { left: ['0%', `${d.drop * 100}%`], opacity: [0, 1, 0], scale: [0.8, 1, 0.4] }}
                    transition={{ duration: d.survives ? 8 : 8 * d.drop, delay: d.delay, repeat: Infinity, repeatDelay: d.survives ? 0 : 8 * (1 - d.drop), ease: 'linear' }}
                />
            ))}
        </div>
    );
};

const Pipeline = () => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-100px' });
    return (
        <section className="relative py-24 sm:py-32">
            <div className="wrap">
                <SectionTitle eyebrow="How we hire" title="A focused pipeline. Only the best get through." sub="A structured, five-stage process — so you spend your time on a shortlist, not a pile of CVs." />

                <div ref={ref} className="mt-16 overflow-hidden rounded-[32px] border border-slate-line bg-white p-6 shadow-card sm:p-10">
                    <div className="hidden md:block"><Flow /></div>
                    <div className="grid gap-6 md:mt-4 md:grid-cols-5">
                        {hiringSteps.map((s, i) => {
                            const Icon = icons[i];
                            const last = i === hiringSteps.length - 1;
                            return (
                                <motion.div
                                    key={s.k}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                                    className="group relative"
                                >
                                    <div className="flex items-center gap-3 md:flex-col md:items-start">
                                        <span className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-all duration-500 group-hover:-translate-y-1 ${last ? 'bg-gold text-navy-900' : 'bg-navy-900 text-white'}`}>
                                            <Icon className="h-6 w-6" />
                                            <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-teal font-mono text-[10px] font-semibold text-white">{i + 1}</span>
                                        </span>
                                        <h3 className="text-xl font-extrabold md:mt-5">{s.k}</h3>
                                    </div>
                                    <p className="mt-2 text-[15px] leading-relaxed text-slate-mute">{s.d}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pipeline;
