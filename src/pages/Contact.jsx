import React from 'react';
import { Mail, Linkedin, ArrowUpRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/ui/Reveal';
import LeadForm from '../components/LeadForm';
import Global from '../components/sections/Global';
import { EMAIL, LINKEDIN } from '../data/site';

const Contact = () => (
    <>
        <PageHero crumb="Contact" title="Let's talk about what you need." sub="Hiring engineers, building a team or starting a project — send us a message and we'll get back to you." />
        <section className="wrap grid gap-6 pb-10 lg:grid-cols-[1fr_1.4fr]">
            <div className="space-y-4">
                {[
                    { icon: Mail, l: 'Email', v: EMAIL, href: `mailto:${EMAIL}` },
                    { icon: Linkedin, l: 'LinkedIn', v: 'Tech Advance Global Solutions', href: LINKEDIN, ext: true },
                ].map((c, i) => (
                    <Reveal key={c.l} delay={i * 0.08}>
                        <a href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex items-center gap-4 rounded-3xl border border-slate-line bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-float">
                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-white transition-colors group-hover:bg-teal"><c.icon className="h-5 w-5" /></span>
                            <span className="min-w-0 flex-1">
                                <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-mute">{c.l}</span>
                                <span className="block truncate font-bold">{c.v}</span>
                            </span>
                            <ArrowUpRight className="h-5 w-5 text-slate-mute transition-transform group-hover:rotate-45 group-hover:text-teal" />
                        </a>
                    </Reveal>
                ))}
                <Reveal delay={0.16}>
                    <Link to="/hire-talent#brief" className="group block overflow-hidden rounded-3xl bg-teal p-7 text-white shadow-teal">
                        <Users className="h-7 w-7" />
                        <p className="mt-5 font-display text-2xl font-extrabold">Need engineers?</p>
                        <p className="mt-1 text-white/85">Use our hiring brief to tell us about the role.</p>
                        <span className="mt-5 inline-flex items-center gap-1 font-bold">Share a brief <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" /></span>
                    </Link>
                </Reveal>
            </div>
            <Reveal delay={0.1}>
                <div className="rounded-[28px] border border-slate-line bg-white p-6 shadow-float sm:p-10">
                    <h2 className="text-3xl font-extrabold">Send us a message</h2>
                    <p className="mb-8 mt-2 text-slate-mute">Choose what you&apos;re interested in and tell us a little about it.</p>
                    <LeadForm kind="project" />
                </div>
            </Reveal>
        </section>
        <Global />
    </>
);

export default Contact;
