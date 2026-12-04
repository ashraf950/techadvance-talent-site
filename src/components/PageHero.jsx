import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import SplitText from './ui/SplitText';
import { ease } from '../lib/motion';

/** Inner-page hero: breadcrumb, split title, optional visual on the right. */
const PageHero = ({ crumb, title, sub, children, aside }) => (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16">
        <div className="absolute inset-0 bg-grid mask-radial" />
        <div className="absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full bg-teal-100/70 blur-[100px] animate-drift" />
        <div className="absolute -left-32 top-40 h-[380px] w-[380px] rounded-full bg-navy-100 blur-[100px] animate-drift" style={{ animationDelay: '-7s' }} />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
                <motion.nav initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="flex items-center gap-1.5 text-sm text-slate-mute">
                    <Link to="/" className="hover:text-teal-700">Home</Link>
                    <ChevronRight className="h-3.5 w-3.5" />
                    <span className="font-semibold text-navy-900">{crumb}</span>
                </motion.nav>
                <h1 className="mt-6 text-[44px] font-extrabold leading-[1.02] sm:text-6xl lg:text-[76px]">
                    <SplitText delay={0.1}>{title}</SplitText>
                </h1>
                {sub && (
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease }} className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-mute sm:text-xl">
                        {sub}
                    </motion.p>
                )}
                {children && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease }} className="mt-9 flex flex-wrap gap-3">
                        {children}
                    </motion.div>
                )}
            </div>
            {aside && (
                <motion.div initial={{ opacity: 0, scale: 0.92, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease }}>
                    {aside}
                </motion.div>
            )}
        </div>
    </section>
);

export default PageHero;
