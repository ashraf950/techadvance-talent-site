import React from 'react';
import Hero from '../components/sections/Hero';
import HiringModels from '../components/sections/HiringModels';
import Roles from '../components/sections/Roles';
import Pipeline from '../components/sections/Pipeline';
import StatsBand from '../components/sections/StatsBand';
import Compare from '../components/sections/Compare';
import ServicesGrid from '../components/sections/ServicesGrid';
import Global from '../components/sections/Global';
import CareersTeaser from '../components/sections/CareersTeaser';
import Faq from '../components/sections/Faq';
import Marquee from '../components/ui/Marquee';
import ScrollText from '../components/ui/ScrollText';
import { skillsTicker } from '../data/site';

const SkillRows = () => (
    <section className="border-y border-slate-line bg-white py-8">
        <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-slate-mute">Skills we source and deliver with</p>
        <div className="space-y-3">
            <Marquee speed={45}>
                {skillsTicker.map((s) => (
                    <span key={s} className="mx-1.5 rounded-full border border-slate-line bg-canvas px-5 py-2.5 font-display text-[15px] font-bold text-navy-800">{s}</span>
                ))}
            </Marquee>
            <Marquee speed={50} reverse>
                {[...skillsTicker].reverse().map((s) => (
                    <span key={s} className="mx-1.5 rounded-full bg-navy-900 px-5 py-2.5 font-display text-[15px] font-bold text-white">{s}</span>
                ))}
            </Marquee>
        </div>
    </section>
);

const Home = () => (
    <>
        <Hero />
        <SkillRows />
        <section className="wrap py-24 sm:py-32">
            <ScrollText
                className="mx-auto max-w-5xl text-center font-display text-3xl font-extrabold leading-[1.2] tracking-tight text-navy-900 sm:text-5xl"
                text="Great products are built by great people. We connect ambitious companies with the engineers they need — and deliver the technology that moves them forward."
            />
        </section>
        <HiringModels />
        <Roles />
        <Pipeline />
        <StatsBand />
        <Compare />
        <ServicesGrid />
        <Global />
        <CareersTeaser />
        <Faq />
    </>
);

export default Home;
