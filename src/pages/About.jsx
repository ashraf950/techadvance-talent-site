import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Target, Eye, Lightbulb, TrendingUp, HeartHandshake, ShieldCheck, ArrowUpRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionTitle from '../components/ui/SectionTitle';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import ScrollText from '../components/ui/ScrollText';
import Button from '../components/ui/Button';
import Global from '../components/sections/Global';
import StatsBand from '../components/sections/StatsBand';

const imgs = [
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop',
];

const Collage = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
    const y2 = useTransform(scrollYProgress, [0, 1], [140, -100]);
    const clip = useTransform(scrollYProgress, [0, 0.4], ['inset(18% 18% 18% 18% round 40px)', 'inset(0% 0% 0% 0% round 28px)']);
    return (
        <div ref={ref} className="relative mx-auto grid max-w-6xl gap-4 md:grid-cols-12">
            <motion.div style={{ y: y1, clipPath: clip }} className="h-[420px] overflow-hidden md:col-span-8 md:h-[560px]">
                <img src={imgs[0]} alt="Tech Advance team collaborating" className="h-full w-full object-cover" loading="lazy" />
            </motion.div>
            <div className="flex flex-col gap-4 md:col-span-4">
                <motion.div style={{ y: y2 }} className="h-[260px] overflow-hidden rounded-[28px] shadow-float">
                    <img src={imgs[1]} alt="Team workshop" className="h-full w-full object-cover" loading="lazy" />
                </motion.div>
                <motion.div style={{ y: y2 }} className="flex flex-1 flex-col justify-end rounded-[28px] bg-teal p-7 text-white">
                    <p className="font-display text-3xl font-extrabold leading-tight">Thinkers. Doers. Innovators.</p>
                </motion.div>
            </div>
        </div>
    );
};

const values = [
    { icon: Lightbulb, t: 'Creativity', d: 'Every voice matters. We blend creativity with AI and technology to craft better solutions.' },
    { icon: TrendingUp, t: 'Growth & innovation', d: 'We nurture curiosity and embrace new ideas, technologies and possibilities every day.' },
    { icon: HeartHandshake, t: 'Partnership', d: 'We work with clients and candidates, not just for them — transparent and accountable.' },
    { icon: ShieldCheck, t: 'Quality & trust', d: 'Careful screening, regular testing and honest communication in everything we do.' },
];

const About = () => (
    <>
        <PageHero crumb="About" title="People-first. Technology-driven." sub="Tech Advance Global Solutions (TAGS) is a dynamic IT company with headquarters in Noida, India and an office in Brussels, Belgium — connecting businesses with talent and technology." />
        <section className="wrap pb-16"><Collage /></section>
        <section className="wrap py-20">
            <ScrollText className="mx-auto max-w-5xl text-center font-display text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-5xl" text="Our strength lies in building scalable, future-ready products, offering expert consulting and IT services, and delivering specialised talent tailored to every client's needs." />
        </section>
        <section className="wrap grid gap-4 pb-24 md:grid-cols-2">
            {[
                { icon: Target, k: 'Mission', d: 'To help companies build smarter, move faster and unlock the engineering expertise they need to lead the future.', cls: 'bg-navy-900 text-white', sub: 'text-white/70', ic: 'text-teal' },
                { icon: Eye, k: 'Vision', d: 'To become a global leader in AI-driven solutions, strategic IT consulting and specialised talent delivery — enabling organisations to turn challenges into opportunities.', cls: 'bg-white border border-slate-line shadow-card', sub: 'text-slate-mute', ic: 'text-teal-700' },
            ].map((b, i) => (
                <Reveal key={b.k} delay={i * 0.1}>
                    <TiltCard max={5} className={`h-full rounded-[28px] p-8 sm:p-12 ${b.cls}`}>
                        <b.icon className={`h-9 w-9 ${b.ic}`} />
                        <h2 className="mt-8 text-5xl font-extrabold">{b.k}</h2>
                        <p className={`mt-4 text-lg leading-relaxed ${b.sub}`}>{b.d}</p>
                    </TiltCard>
                </Reveal>
            ))}
        </section>
        <StatsBand />
        <section className="py-24 sm:py-32">
            <div className="wrap">
                <SectionTitle eyebrow="Our values" title="What we stand for." />
                <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {values.map((v, i) => (
                        <Reveal key={v.t} delay={i * 0.08}>
                            <div className="group h-full rounded-[24px] border border-slate-line bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-navy-900 hover:bg-navy-900 hover:shadow-navy">
                                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 transition-colors group-hover:bg-teal"><v.icon className="h-5 w-5 text-teal-700 group-hover:text-white" /></span>
                                <h3 className="mt-8 text-2xl font-extrabold transition-colors group-hover:text-white">{v.t}</h3>
                                <p className="mt-2 text-slate-mute transition-colors group-hover:text-white/70">{v.d}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
        <Global />
        <div className="wrap flex justify-center pb-10">
            <Button to="/careers" size="lg" icon={<ArrowUpRight className="h-5 w-5" />}>Join the team</Button>
        </div>
    </>
);

export default About;
