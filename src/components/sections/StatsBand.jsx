import React from 'react';
import Counter from '../ui/Counter';
import Reveal from '../ui/Reveal';

const stats = [
    { n: 4, l: 'Hiring models', d: 'Contract, permanent, teams & delivery centres' },
    { n: 9, l: 'Talent domains', d: 'From Java & mainframe to AI and cloud' },
    { n: 8, l: 'Service lines', d: 'End-to-end technology delivery' },
    { n: 2, l: 'Offices', d: 'Noida, India & Brussels, Belgium' },
];

const StatsBand = () => (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white">
        <div className="absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
        <div className="absolute left-1/2 top-1/2 h-72 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/20 blur-[100px]" />
        <div className="wrap relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
                <Reveal key={s.l} delay={i * 0.1} className="border-l border-white/15 pl-6">
                    <Counter to={s.n} className="font-display text-6xl font-extrabold tabular-nums text-white sm:text-7xl" />
                    <p className="mt-2 font-display text-lg font-bold">{s.l}</p>
                    <p className="mt-1 text-sm text-white/55">{s.d}</p>
                </Reveal>
            ))}
        </div>
    </section>
);

export default StatsBand;
