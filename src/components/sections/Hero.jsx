import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, CheckCircle2, CalendarCheck, MapPin, ShieldCheck, Layers, Globe2 } from 'lucide-react';
import Button from '../ui/Button';
import SplitText from '../ui/SplitText';
import { ease } from '../../lib/motion';

const words = ['build.', 'scale.', 'innovate.', 'deliver.'];

const RotatingWord = () => {
    const [i, setI] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
        return () => clearInterval(t);
    }, []);
    return (
        <span className="relative inline-grid overflow-hidden align-bottom">
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={words[i]}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.6, ease }}
                    className="accent-text col-start-1 row-start-1 pb-1"
                >
                    {words[i]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
};

/* ---------- Animated talent-search console ---------- */

const searches = [
    { q: 'Senior Java Full Stack Engineer', people: [['RK', 'Java · Spring Boot · React', 92], ['AS', 'Java · Microservices · AWS', 86], ['PM', 'Java · Angular · Kafka', 81]] },
    { q: 'Data Engineer — Spark & Azure', people: [['NV', 'Spark · Azure · SQL', 90], ['DK', 'Python · Databricks · ETL', 84], ['SG', 'Kafka · Spark · Power BI', 79]] },
    { q: 'Mainframe COBOL Developer', people: [['VS', 'COBOL · JCL · DB2', 94], ['MA', 'COBOL · CICS · VSAM', 87], ['TR', 'DB2 · JCL · Migration', 80]] },
];
const grads = ['from-teal to-navy-700', 'from-navy-700 to-navy-900', 'from-gold to-teal'];

const useTyping = (text, speed = 45) => {
    const [out, setOut] = useState('');
    useEffect(() => {
        let i = 0;
        const t0 = setTimeout(function tick() {
            i += 1;
            setOut(text.slice(0, i));
            if (i < text.length) setTimeout(tick, speed);
        }, 0);
        return () => clearTimeout(t0);
    }, [text, speed]);
    return out;
};

const TalentConsole = () => {
    const [idx, setIdx] = useState(0);
    const s = searches[idx];
    const typed = useTyping(s.q);
    const done = typed.length === s.q.length;

    useEffect(() => {
        const t = setInterval(() => setIdx((v) => (v + 1) % searches.length), 6000);
        return () => clearInterval(t);
    }, []);

    return (
        <div className="relative">
            {/* glow */}
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-teal/25 via-transparent to-navy-600/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-slate-line bg-white shadow-float">
                <div className="flex items-center justify-between border-b border-slate-line px-5 py-3.5">
                    <div className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-mute">TAGS · talent match</span>
                    <span className="h-2.5 w-8" />
                </div>
                <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-3 rounded-2xl border border-slate-line bg-canvas px-4 py-3.5">
                        <Search className="h-4 w-4 shrink-0 text-teal-700" />
                        <span className="truncate text-[15px] font-medium text-navy-900">
                            {typed}
                            <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }} className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-teal" />
                        </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-mute">{done ? 'Shortlisted profiles' : 'Searching network…'}</span>
                        {!done && <span className="h-1 w-24 overflow-hidden rounded-full bg-navy-50"><span className="block h-full w-1/2 animate-shimmer rounded-full bg-gradient-to-r from-transparent via-teal to-transparent bg-[length:200%_100%]" /></span>}
                    </div>

                    <div className="mt-3 min-h-[228px] space-y-2.5">
                        <AnimatePresence mode="popLayout">
                            {done && s.people.map(([init, skills, fit], k) => (
                                <motion.div
                                    key={`${idx}-${init}`}
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -30 }}
                                    transition={{ delay: k * 0.12, duration: 0.5, ease }}
                                    className="flex items-center gap-3 rounded-2xl border border-slate-line p-3"
                                >
                                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${grads[k]} font-display text-sm font-bold text-white`}>{init}</span>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-navy-900">{skills}</p>
                                        <div className="mt-1.5 flex items-center gap-2">
                                            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-navy-50">
                                                <motion.span initial={{ width: 0 }} animate={{ width: `${fit}%` }} transition={{ delay: 0.3 + k * 0.12, duration: 1, ease }} className="block h-full rounded-full bg-gradient-to-r from-teal to-teal-700" />
                                            </span>
                                            <span className="text-[11px] font-semibold text-teal-700">Skill fit</span>
                                        </div>
                                    </div>
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-teal" />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                    <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-slate-mute/70">Illustrative example</p>
                </div>
            </div>

            {/* floating badges */}
            <motion.div
                initial={{ opacity: 0, scale: 0.6, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: [0, -10, 0] }}
                transition={{ opacity: { delay: 1.6 }, scale: { delay: 1.6, type: 'spring' }, x: { delay: 1.6 }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
                className="absolute -left-6 top-24 hidden items-center gap-2.5 rounded-2xl border border-slate-line bg-white px-4 py-3 shadow-float sm:flex lg:-left-12"
            >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-50"><CalendarCheck className="h-4 w-4 text-gold-600" /></span>
                <div>
                    <p className="text-xs font-bold text-navy-900">Interview scheduled</p>
                    <p className="text-[11px] text-slate-mute">with your team</p>
                </div>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1, y: [0, 10, 0] }}
                transition={{ opacity: { delay: 2 }, scale: { delay: 2, type: 'spring' }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 } }}
                className="absolute -bottom-6 -right-4 hidden items-center gap-2 rounded-2xl bg-navy-900 px-4 py-3 text-white shadow-navy sm:flex"
            >
                <MapPin className="h-4 w-4 text-teal" />
                <span className="text-xs font-semibold">India talent · EU collaboration</span>
            </motion.div>
        </div>
    );
};

const Hero = () => (
    <section className="relative overflow-hidden pb-20 pt-8 sm:pt-14 lg:pb-28">
        <div className="absolute inset-0 bg-grid mask-radial" />
        <div className="absolute -right-40 -top-20 h-[560px] w-[560px] rounded-full bg-teal-100/80 blur-[110px] animate-drift" />
        <div className="absolute -left-40 top-60 h-[460px] w-[460px] rounded-full bg-navy-100 blur-[110px] animate-drift" style={{ animationDelay: '-7s' }} />

        <div className="wrap relative grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
            <div>
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease }} className="inline-flex items-center gap-2 rounded-full border border-slate-line bg-white px-3 py-1.5 shadow-card">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute h-full w-full animate-ring rounded-full bg-teal" />
                        <span className="relative h-2 w-2 rounded-full bg-teal" />
                    </span>
                    <span className="text-[13px] font-semibold text-navy-800">Tech talent &amp; engineering partner</span>
                </motion.div>

                <h1 className="mt-7 text-[46px] font-extrabold leading-[1.02] tracking-[-0.03em] text-navy-900 sm:text-[64px] lg:text-[76px]">
                    <SplitText delay={0.3} stagger={0.07}>Top tech talent, ready to</SplitText>{' '}
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
                        <RotatingWord />
                    </motion.span>
                </h1>

                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.8, ease }} className="mt-7 max-w-xl text-lg leading-relaxed text-slate-mute sm:text-xl">
                    From one specialist to a full delivery centre — we source, screen and support engineers who fit your stack and culture, and deliver AI, cloud and software projects end-to-end.
                </motion.p>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.95, ease }} className="mt-9 flex flex-wrap gap-3">
                    <Button to="/hire-talent" size="lg" icon={<ArrowUpRight className="h-5 w-5" />}>Hire talent</Button>
                    <Button to="/services" variant="outline" size="lg">Explore services</Button>
                </motion.div>

                <motion.ul initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.1, delayChildren: 1.2 } } }} className="mt-10 grid gap-3 sm:grid-cols-3">
                    {[[ShieldCheck, 'Pre-screened engineers'], [Layers, 'Flexible hiring models'], [Globe2, 'India + Europe']].map(([Icon, t]) => (
                        <motion.li key={t} variants={{ h: { opacity: 0, y: 12 }, s: { opacity: 1, y: 0 } }} className="flex items-center gap-2 text-sm font-semibold text-navy-800">
                            <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-50"><Icon className="h-4 w-4 text-teal-700" /></span>
                            {t}
                        </motion.li>
                    ))}
                </motion.ul>
            </div>

            <motion.div initial={{ opacity: 0, y: 40, rotateX: 12 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1.1, delay: 0.4, ease }} style={{ transformPerspective: 1200 }}>
                <TalentConsole />
            </motion.div>
        </div>
    </section>
);

export default Hero;
