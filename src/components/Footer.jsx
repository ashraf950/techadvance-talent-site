import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Linkedin, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';
import Button from './ui/Button';
import SplitText from './ui/SplitText';
import { services, offices, EMAIL, LINKEDIN } from '../data/site';

const Footer = () => (
    <footer className="relative mt-10 overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-grid-light [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
        <div className="absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-teal/25 blur-[130px] animate-drift" />
        <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-navy-600/60 blur-[130px] animate-drift" style={{ animationDelay: '-6s' }} />

        <div className="wrap relative">
            {/* CTA */}
            <div className="grid items-end gap-10 border-b border-white/10 py-20 sm:py-28 lg:grid-cols-[1.5fr_1fr]">
                <div>
                    <span className="eyebrow-light"><span className="h-[2px] w-6 rounded bg-teal-100" /> Let&apos;s work together</span>
                    <h2 className="mt-5 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
                        <SplitText inView stagger={0.05}>{['Build your team. ', <span key="s" className="text-teal">Ship your product.</span>]}</SplitText>
                    </h2>
                </div>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                    <Button to="/hire-talent" variant="teal" size="lg" icon={<ArrowUpRight className="h-5 w-5" />}>Hire talent</Button>
                    <Button to="/contact" variant="ghost" size="lg">Start a project</Button>
                </motion.div>
            </div>

            <div className="grid gap-12 py-16 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <Logo light />
                    <p className="mt-6 max-w-sm leading-relaxed text-white/65">
                        A technology talent and engineering partner — connecting businesses with skilled engineers and delivering AI, cloud and software projects from India and Europe.
                    </p>
                    <div className="mt-6 flex gap-2">
                        {[{ href: `mailto:${EMAIL}`, icon: Mail, l: 'Email' }, { href: LINKEDIN, icon: Linkedin, l: 'LinkedIn', ext: true }].map((s) => (
                            <a key={s.l} href={s.href} aria-label={s.l} {...(s.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-teal hover:bg-teal">
                                <s.icon className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-8 lg:col-span-4">
                    <div>
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">Talent</h4>
                        <ul className="mt-5 space-y-3 text-[15px]">
                            {['Contract staffing', 'Permanent recruitment', 'Project teams', 'Delivery centre'].map((t) => (
                                <li key={t}><Link to="/hire-talent" className="text-white/75 transition-colors hover:text-teal">{t}</Link></li>
                            ))}
                        </ul>
                        <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">Company</h4>
                        <ul className="mt-5 space-y-3 text-[15px]">
                            {[['About', '/about'], ['Careers', '/careers'], ['Contact', '/contact']].map(([n, to]) => (
                                <li key={to}><Link to={to} className="text-white/75 transition-colors hover:text-teal">{n}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">Services</h4>
                        <ul className="mt-5 space-y-3 text-[15px]">
                            {services.map((s) => (
                                <li key={s.slug}><Link to={`/services#${s.slug}`} className="text-white/75 transition-colors hover:text-teal">{s.title}</Link></li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="space-y-4 lg:col-span-4">
                    {offices.map((o) => (
                        <div key={o.code} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-teal/40">
                            <div className="flex items-center gap-2">
                                <span className="rounded bg-teal px-1.5 py-0.5 font-mono text-[10px] font-semibold">{o.code}</span>
                                <span className="font-display font-bold">{o.city}, {o.country}</span>
                            </div>
                            <p className="mt-2 flex gap-2 text-[13px] leading-relaxed text-white/60">
                                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
                                <span>{o.company}<br />{o.address.join(', ')}</span>
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
                <p>© {new Date().getFullYear()} Tech Advance Global Solutions. All rights reserved.</p>
                <p className="font-mono uppercase tracking-[0.2em]">Noida · Brussels</p>
            </div>
        </div>
    </footer>
);

export default Footer;
