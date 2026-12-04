import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { services } from '../../data/site';

const ServicesGrid = () => (
    <section className="relative bg-white py-24 sm:py-32">
        <div className="wrap">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <SectionTitle eyebrow="Beyond talent" title="We also deliver the work." sub="When you need outcomes rather than headcount, our teams take projects from idea to production." />
                <Button to="/services" variant="outline" icon={<ArrowUpRight className="h-4 w-4" />}>All services</Button>
            </div>
            <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-slate-line bg-slate-line sm:grid-cols-2 lg:grid-cols-4">
                {services.map((s, i) => (
                    <motion.div key={s.slug} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.08, duration: 0.6 }}>
                        <Link to={`/services#${s.slug}`} className="group relative flex h-full min-h-[250px] flex-col overflow-hidden bg-white p-7">
                            <span className="absolute inset-0 translate-y-full bg-navy-900 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
                            <div className="relative flex items-start justify-between">
                                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-teal">
                                    <s.icon className="h-6 w-6 text-teal-700 transition-colors group-hover:text-white" />
                                </span>
                                <ArrowUpRight className="h-5 w-5 text-slate-mute transition-all duration-500 group-hover:rotate-45 group-hover:text-teal" />
                            </div>
                            <h3 className="relative mt-auto pt-10 text-xl font-extrabold transition-colors group-hover:text-white">{s.title}</h3>
                            <p className="relative mt-2 text-sm leading-relaxed text-slate-mute transition-colors group-hover:text-white/70">{s.desc}</p>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

export default ServicesGrid;
