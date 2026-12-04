import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import PageHero from '../components/PageHero';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import SectionTitle from '../components/ui/SectionTitle';
import { services } from '../data/site';

const Hex = () => (
    <div className="grid grid-cols-4 gap-3">
        {services.map((s, i) => (
            <motion.div
                key={s.slug}
                initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, i % 2 ? -8 : 8, 0] }}
                transition={{ opacity: { delay: 0.3 + i * 0.07 }, scale: { delay: 0.3 + i * 0.07, type: 'spring' }, rotate: { delay: 0.3 + i * 0.07 }, y: { duration: 4 + (i % 3), repeat: Infinity, ease: 'easeInOut' } }}
                className={`grid aspect-square place-items-center rounded-3xl shadow-card ${[0, 5].includes(i) ? 'bg-navy-900' : i === 3 ? 'bg-teal' : 'border border-slate-line bg-white'}`}
            >
                <s.icon className={`h-8 w-8 ${[0, 5, 3].includes(i) ? 'text-white' : 'text-teal-700'}`} strokeWidth={1.6} />
            </motion.div>
        ))}
    </div>
);

const steps = [
    ['Discover', 'Goals, users and constraints — before a line of code.'],
    ['Design', 'Architecture, UX and a plan you can challenge.'],
    ['Build', 'Short agile sprints with demos and continuous testing.'],
    ['Launch', 'Automated, low-risk releases to market.'],
    ['Scale', 'Monitor, optimise and grow with you.'],
];

const Delivery = () => (
    <section className="py-24 sm:py-32">
        <div className="wrap">
            <SectionTitle align="center" eyebrow="How we deliver" title="Agile, from first call to scale." />
            <div className="relative mt-16 grid gap-6 md:grid-cols-5">
                <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} className="absolute left-[10%] right-[10%] top-7 hidden h-[2px] origin-left bg-gradient-to-r from-navy-900 via-teal to-gold md:block" />
                {steps.map(([k, d], i) => (
                    <Reveal key={k} delay={0.2 + i * 0.15} className="relative text-center">
                        <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full border-4 border-canvas bg-navy-900 font-display text-lg font-extrabold text-white">{i + 1}</span>
                        <h3 className="mt-5 text-xl font-extrabold">{k}</h3>
                        <p className="mx-auto mt-2 max-w-[200px] text-[15px] text-slate-mute">{d}</p>
                    </Reveal>
                ))}
            </div>
        </div>
    </section>
);

const Services = () => {
    const [active, setActive] = useState(services[0].slug);
    useEffect(() => {
        const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
        services.forEach((s) => { const el = document.getElementById(s.slug); if (el) io.observe(el); });
        return () => io.disconnect();
    }, []);

    return (
        <>
            <PageHero crumb="Services" title="Technology delivery, end to end." sub="When you need outcomes rather than headcount, our teams design, build and run the solution with you." aside={<Hex />}>
                <Button to="/contact" size="lg" icon={<ArrowUpRight className="h-5 w-5" />}>Start a project</Button>
            </PageHero>

            <section className="wrap grid gap-10 pb-16 lg:grid-cols-[260px_1fr]">
                <aside className="hidden lg:block">
                    <nav className="sticky top-28 space-y-1">
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-mute">Services</p>
                        {services.map((s) => (
                            <a key={s.slug} href={`#${s.slug}`} className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition-colors ${active === s.slug ? 'text-white' : 'text-slate-mute hover:text-navy-900'}`}>
                                {active === s.slug && <motion.span layoutId="svc-active" className="absolute inset-0 rounded-xl bg-navy-900" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                                <s.icon className={`relative h-4 w-4 ${active === s.slug ? 'text-teal' : ''}`} />
                                <span className="relative">{s.title}</span>
                            </a>
                        ))}
                    </nav>
                </aside>
                <div className="grid gap-5 md:grid-cols-2">
                    {services.map((s, i) => (
                        <Reveal key={s.slug} delay={(i % 2) * 0.08}>
                            <TiltCard max={5} id={s.slug} className="h-full scroll-mt-28 overflow-hidden rounded-[28px] border border-slate-line bg-white p-8 shadow-card">
                                <div className="flex items-start justify-between">
                                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-teal transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><s.icon className="h-6 w-6" /></span>
                                    <span className="font-display text-5xl font-extrabold text-navy-900/[0.06]">0{i + 1}</span>
                                </div>
                                <h2 className="mt-8 text-3xl font-extrabold">{s.title}</h2>
                                <p className="mt-3 leading-relaxed text-slate-mute">{s.desc}</p>
                                <ul className="mt-6 grid grid-cols-2 gap-2">
                                    {s.points.map((p) => (
                                        <li key={p} className="flex items-center gap-2 text-sm font-semibold text-navy-800">
                                            <Check className="h-4 w-4 text-teal" strokeWidth={3} />{p}
                                        </li>
                                    ))}
                                </ul>
                            </TiltCard>
                        </Reveal>
                    ))}
                </div>
            </section>
            <Delivery />
        </>
    );
};

export default Services;
