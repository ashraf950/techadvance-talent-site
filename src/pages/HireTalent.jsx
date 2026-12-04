import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CheckCircle2, Clock3, ShieldCheck, Users } from 'lucide-react';
import PageHero from '../components/PageHero';
import Button from '../components/ui/Button';
import Reveal from '../components/ui/Reveal';
import SectionTitle from '../components/ui/SectionTitle';
import HiringModels from '../components/sections/HiringModels';
import Roles from '../components/sections/Roles';
import Pipeline from '../components/sections/Pipeline';
import Compare from '../components/sections/Compare';
import Faq from '../components/sections/Faq';
import LeadForm from '../components/LeadForm';

const HeroVisual = () => (
    <div className="relative mx-auto aspect-square max-w-[440px]">
        <div className="absolute inset-0 rounded-full border border-dashed border-navy-100 animate-spin-slow" />
        <div className="absolute inset-[14%] rounded-full border border-slate-line animate-spin-rev" />
        <div className="absolute inset-[30%] grid place-items-center rounded-full bg-navy-900 shadow-navy">
            <Users className="h-14 w-14 text-teal" strokeWidth={1.5} />
        </div>
        {[
            ['JS', 'Java', 'left-[2%] top-[20%]', 'from-teal to-navy-700'],
            ['DE', 'Data', 'right-[4%] top-[10%]', 'from-navy-700 to-navy-900'],
            ['CL', 'Cloud', 'right-[-2%] bottom-[26%]', 'from-gold to-teal'],
            ['QA', 'QA', 'left-[8%] bottom-[8%]', 'from-navy-600 to-teal'],
            ['AI', 'AI/ML', 'left-[42%] top-[-2%]', 'from-teal to-gold'],
        ].map(([i, l, pos, g], k) => (
            <motion.div key={i} className={`absolute ${pos}`} initial={{ scale: 0 }} animate={{ scale: 1, y: [0, -10, 0] }} transition={{ scale: { delay: 0.6 + k * 0.12, type: 'spring' }, y: { duration: 4 + k, repeat: Infinity, ease: 'easeInOut' } }}>
                <div className="flex items-center gap-2 rounded-2xl border border-slate-line bg-white p-2 pr-4 shadow-float">
                    <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${g} font-display text-sm font-bold text-white`}>{i}</span>
                    <span className="text-sm font-bold">{l}</span>
                </div>
            </motion.div>
        ))}
    </div>
);

const promises = [
    { icon: ShieldCheck, t: 'Vetted for skill & fit', d: 'Structured technical and culture-fit screening before you meet anyone.' },
    { icon: Clock3, t: 'Less time hiring', d: 'A focused shortlist means fewer interviews and faster decisions.' },
    { icon: CheckCircle2, t: 'Support after the hire', d: 'We stay close through onboarding, and help if things need to change.' },
];

const HireTalent = () => (
    <>
        <PageHero
            crumb="Hire Talent"
            title="Hire engineers who fit — fast."
            sub="Contract specialists, permanent hires, project teams or a dedicated delivery centre. Tell us what you need and we'll handle the search."
            aside={<HeroVisual />}
        >
            <Button href="#brief" size="lg" icon={<ArrowDown className="h-5 w-5" />}>Share your brief</Button>
            <Button href="#models" variant="outline" size="lg">Hiring models</Button>
        </PageHero>

        <section className="wrap grid gap-4 pb-8 md:grid-cols-3">
            {promises.map((p, i) => (
                <Reveal key={p.t} delay={i * 0.1}>
                    <div className="flex h-full gap-4 rounded-3xl border border-slate-line bg-white p-6 shadow-card">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-teal text-white"><p.icon className="h-5 w-5" /></span>
                        <div>
                            <h3 className="text-lg font-extrabold">{p.t}</h3>
                            <p className="mt-1 text-[15px] text-slate-mute">{p.d}</p>
                        </div>
                    </div>
                </Reveal>
            ))}
        </section>

        <div id="models" className="scroll-mt-24"><HiringModels /></div>
        <Roles />
        <Pipeline />
        <Compare />

        <section id="brief" className="relative scroll-mt-24 py-24 sm:py-32">
            <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
                <div>
                    <SectionTitle eyebrow="Hiring brief" title="Tell us who you need." sub="Share the role and we'll come back to arrange a short call — whether it's one engineer or a full team." />
                    <Reveal delay={0.2} className="mt-10 space-y-4">
                        {['We review your brief', 'Short call to scope the role', 'Shortlist of matched profiles'].map((s, i) => (
                            <div key={s} className="flex items-center gap-4">
                                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-900 font-mono text-sm font-semibold text-white">{i + 1}</span>
                                <span className="font-semibold">{s}</span>
                            </div>
                        ))}
                    </Reveal>
                </div>
                <Reveal delay={0.1}>
                    <div className="rounded-[28px] border border-slate-line bg-white p-6 shadow-float sm:p-10">
                        <LeadForm kind="hire" />
                    </div>
                </Reveal>
            </div>
        </section>

        <Faq />
    </>
);

export default HireTalent;
