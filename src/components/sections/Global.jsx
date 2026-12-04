import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import { offices } from '../../data/site';

const zones = { BE: 'Europe/Brussels', IN: 'Asia/Kolkata' };

const useNow = () => {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(t);
    }, []);
    return now;
};

const Clock = ({ zone, now }) => {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(now);
    const get = (t) => Number(parts.find((p) => p.type === t)?.value || 0);
    const h = get('hour'), m = get('minute'), s = get('second');
    const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    return (
        <div className="flex items-center gap-4">
            <svg viewBox="0 0 64 64" className="h-16 w-16">
                <circle cx="32" cy="32" r="30" fill="#fff" stroke="#E3E8F2" strokeWidth="2" />
                {Array.from({ length: 12 }).map((_, i) => (
                    <line key={i} x1="32" y1="5" x2="32" y2={i % 3 ? 8 : 10} stroke="#C9D3E6" strokeWidth="2" transform={`rotate(${i * 30} 32 32)`} />
                ))}
                <line x1="32" y1="32" x2="32" y2="17" stroke="#0B1B3F" strokeWidth="3" strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5} 32 32)`} />
                <line x1="32" y1="32" x2="32" y2="10" stroke="#0B1B3F" strokeWidth="2" strokeLinecap="round" transform={`rotate(${m * 6} 32 32)`} />
                <line x1="32" y1="36" x2="32" y2="9" stroke="#0FB5A6" strokeWidth="1.2" strokeLinecap="round" transform={`rotate(${s * 6} 32 32)`} style={{ transition: 'transform .3s' }} />
                <circle cx="32" cy="32" r="2.5" fill="#0FB5A6" />
            </svg>
            <div>
                <p className="font-display text-3xl font-extrabold tabular-nums">{time}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-mute">Local time</p>
            </div>
        </div>
    );
};

const Global = () => {
    const now = useNow();
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'center 0.5'] });
    const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const ordered = [offices[1], offices[0]]; // Brussels left, Noida right

    return (
        <section ref={ref} className="relative overflow-hidden py-24 sm:py-32">
            <div className="wrap">
                <SectionTitle align="center" eyebrow="Global presence" title="Close to your business. Deep in talent." sub="Client partnerships from Brussels, talent and delivery from Noida — working as one team across time zones." />

                <div className="relative mt-16">
                    <svg viewBox="0 0 1000 160" preserveAspectRatio="none" className="pointer-events-none absolute left-[18%] right-[18%] top-[-40px] hidden h-[160px] w-[64%] md:block">
                        <path d="M0 150 C 250 -30, 750 -30, 1000 150" fill="none" stroke="#E3E8F2" strokeWidth="2" strokeDasharray="8 10" />
                        <motion.path d="M0 150 C 250 -30, 750 -30, 1000 150" fill="none" stroke="url(#g-arc)" strokeWidth="3" strokeLinecap="round" style={{ pathLength: draw }} />
                        <defs>
                            <linearGradient id="g-arc" x1="0" x2="1"><stop offset="0" stopColor="#0B1B3F" /><stop offset=".5" stopColor="#0FB5A6" /><stop offset="1" stopColor="#F2B33D" /></linearGradient>
                        </defs>
                    </svg>

                    <div className="grid gap-6 md:grid-cols-2 md:gap-24">
                        {ordered.map((o, i) => (
                            <Reveal key={o.code} delay={i * 0.15}>
                                <div className="group relative overflow-hidden rounded-[28px] border border-slate-line bg-white p-8 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-float">
                                    <span className="pointer-events-none absolute -right-4 -top-8 font-display text-[150px] font-extrabold leading-none text-navy-900/[0.04] transition-colors duration-500 group-hover:text-teal/10">{o.code}</span>
                                    <div className="relative flex items-center gap-2">
                                        <span className="relative flex h-3 w-3">
                                            <span className="absolute h-full w-full animate-ring rounded-full bg-teal" />
                                            <span className="relative h-3 w-3 rounded-full bg-teal" />
                                        </span>
                                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal-700">{o.role}</span>
                                    </div>
                                    <h3 className="relative mt-4 text-4xl font-extrabold">{o.city}, {o.country}</h3>
                                    <div className="relative mt-6"><Clock zone={zones[o.code]} now={now} /></div>
                                    <p className="relative mt-6 flex gap-2 border-t border-slate-line pt-5 text-sm leading-relaxed text-slate-mute">
                                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                                        <span><span className="font-semibold text-navy-900">{o.company}</span><br />{o.address.join(', ')}</span>
                                    </p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Global;
