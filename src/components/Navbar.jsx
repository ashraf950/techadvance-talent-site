import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, Linkedin, Sparkles } from 'lucide-react';
import Logo from './Logo';
import Button from './ui/Button';
import { nav, EMAIL, LINKEDIN } from '../data/site';
import { ease, easeInOut } from '../lib/motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const [hover, setHover] = useState(null);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);
    const close = () => setOpen(false);

    return (
        <>
            {/* announcement bar */}
            <div className="relative z-40 bg-navy-900 text-white">
                <div className="wrap flex h-10 items-center justify-center gap-2 text-[13px]">
                    <Sparkles className="h-3.5 w-3.5 text-gold" />
                    <span className="text-white/80">Hiring engineers for your team?</span>
                    <Link to="/hire-talent#brief" className="group inline-flex items-center gap-1 font-semibold text-teal-100 hover:text-white">
                        Share your brief <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>

            <motion.header
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease, delay: 0.2 }}
                className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-3'}`}
            >
                <div className="wrap">
                    <nav className={`flex h-16 items-center justify-between rounded-2xl px-3 pl-4 transition-all duration-500 ${scrolled || open ? 'border border-slate-line bg-white/85 shadow-card backdrop-blur-xl' : 'border border-transparent'}`}>
                        <Logo onClick={close} />

                        <ul className="hidden items-center lg:flex" onMouseLeave={() => setHover(null)}>
                            {nav.map((n) => (
                                <li key={n.path} onMouseEnter={() => setHover(n.path)} className="relative">
                                    <NavLink to={n.path} className={({ isActive }) => `relative z-10 block px-4 py-2 text-[15px] font-semibold transition-colors ${isActive ? 'text-teal-700' : 'text-navy-800 hover:text-navy-900'}`}>
                                        {({ isActive }) => (
                                            <>
                                                {n.name}
                                                {isActive && <motion.span layoutId="nav-underline" className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-teal" />}
                                            </>
                                        )}
                                    </NavLink>
                                    {hover === n.path && <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-xl bg-navy-50" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                                </li>
                            ))}
                        </ul>

                        <div className="hidden items-center gap-2 lg:flex">
                            <Button to="/contact" variant="outline" size="sm">Contact</Button>
                            <Button to="/hire-talent" variant="primary" size="sm" icon={<ArrowUpRight className="h-4 w-4" />}>Hire talent</Button>
                        </div>

                        <button onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="relative grid h-11 w-11 place-items-center rounded-xl bg-navy-900 lg:hidden">
                            <span className={`absolute h-[2px] w-5 rounded bg-white transition-all duration-300 ${open ? 'rotate-45' : '-translate-y-[5px]'}`} />
                            <span className={`absolute h-[2px] w-5 rounded bg-white transition-all duration-300 ${open ? '-rotate-45' : 'translate-y-[5px]'}`} />
                        </button>
                    </nav>
                </div>
            </motion.header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ clipPath: 'circle(0% at 100% 0%)' }}
                        animate={{ clipPath: 'circle(150% at 100% 0%)' }}
                        exit={{ clipPath: 'circle(0% at 100% 0%)' }}
                        transition={{ duration: 0.7, ease: easeInOut }}
                        className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-navy-900 px-6 pb-8 pt-32 text-white lg:hidden"
                    >
                        <div className="absolute inset-0 bg-grid-light opacity-60" />
                        <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-teal/30 blur-3xl" />
                        <ul className="relative">
                            {[{ name: 'Home', path: '/' }, ...nav, { name: 'Contact', path: '/contact' }].map((n, i) => (
                                <motion.li key={n.path} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease }} className="border-b border-white/10">
                                    <NavLink to={n.path} end={n.path === '/'} onClick={close} className={({ isActive }) => `flex items-center justify-between py-4 font-display text-3xl font-extrabold ${isActive ? 'text-teal' : 'text-white'}`}>
                                        {n.name}<ArrowUpRight className="h-5 w-5 text-white/40" />
                                    </NavLink>
                                </motion.li>
                            ))}
                        </ul>
                        <div className="relative mt-auto space-y-3 pt-10 text-sm text-white/70">
                            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2"><Mail className="h-4 w-4" /> {EMAIL}</a>
                            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2"><Linkedin className="h-4 w-4" /> LinkedIn</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
