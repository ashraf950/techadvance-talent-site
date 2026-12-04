import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Briefcase } from 'lucide-react';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';
import { jobs } from '../../data/site';

const CareersTeaser = () => (
    <section className="relative py-24 sm:py-32">
        <div className="wrap">
            <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 p-8 text-white sm:p-14">
                <div className="absolute inset-0 bg-grid-light opacity-70" />
                <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal/30 blur-[100px]" />
                <div className="relative grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
                    <div>
                        <SectionTitle light eyebrow="For engineers" title="Looking for your next role?" sub="Join a team of thinkers, doers and innovators — and work on projects with clients across India and Europe." />
                        <div className="mt-8"><Button to="/careers" variant="teal" icon={<ArrowUpRight className="h-4 w-4" />}>See all openings</Button></div>
                    </div>
                    <div className="space-y-3">
                        {jobs.slice(0, 4).map((j, i) => (
                            <motion.div key={j.title} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}>
                                <Link to="/careers" data-cursor-label="View" className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition-all duration-300 hover:border-teal hover:bg-white hover:text-navy-900">
                                    <div>
                                        <p className="font-display text-lg font-bold">{j.title}</p>
                                        <p className="mt-1 flex gap-4 text-sm text-white/60 transition-colors group-hover:text-slate-mute">
                                            <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{j.exp}</span>
                                            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{j.location}</span>
                                        </p>
                                    </div>
                                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 transition-all duration-300 group-hover:rotate-45 group-hover:bg-teal group-hover:text-white"><ArrowUpRight className="h-4 w-4" /></span>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default CareersTeaser;
