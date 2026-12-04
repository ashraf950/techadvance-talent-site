import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import { roleGroups } from '../../data/site';

const FlipCard = ({ r, i }) => {
    const [flipped, setFlipped] = useState(false);
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            className="h-[220px] [perspective:1200px]"
            onMouseEnter={() => setFlipped(true)}
            onMouseLeave={() => setFlipped(false)}
            onClick={() => setFlipped((f) => !f)}
        >
            <motion.div animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="preserve-3d relative h-full w-full">
                {/* front */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-slate-line bg-white p-6 shadow-card">
                    <div className="flex items-start justify-between">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50"><r.icon className="h-6 w-6 text-teal-700" /></span>
                        <RotateCw className="h-4 w-4 text-slate-mute/60" />
                    </div>
                    <div>
                        <p className="font-mono text-xs text-slate-mute">0{i + 1}</p>
                        <h3 className="mt-1 text-2xl font-extrabold">{r.title}</h3>
                    </div>
                </div>
                {/* back */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl bg-navy-900 p-6 text-white [transform:rotateY(180deg)]">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-teal/40 blur-2xl" />
                    <p className="relative font-display text-lg font-bold">{r.title}</p>
                    <div className="relative flex flex-wrap gap-2">
                        {r.skills.map((s) => <span key={s} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium">{s}</span>)}
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Roles = () => (
    <section className="relative bg-white py-24 sm:py-32">
        <div className="absolute inset-0 bg-dots opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
        <div className="wrap relative">
            <SectionTitle align="center" eyebrow="Roles we hire for" title="Specialists across the stack." sub="Hover a card to see the skills we source for — from early-career engineers to architects." />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {roleGroups.map((r, i) => <FlipCard key={r.title} r={r} i={i} />)}
            </div>
        </div>
    </section>
);

export default Roles;
