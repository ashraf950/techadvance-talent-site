import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import mark from '../assets/logo-mark.png';
import { easeInOut, ease } from '../lib/motion';

const COLS = 5;
const line = 'Connecting talent with technology';

/** Once per session: logo + typed tagline + progress, then a 5-column shutter lifts. */
const Preloader = () => {
    const [show, setShow] = useState(() => {
        try { return !sessionStorage.getItem('tags-talent-loaded'); } catch { return true; }
    });

    useEffect(() => {
        if (!show) return;
        document.body.style.overflow = 'hidden';
        const t = setTimeout(() => {
            setShow(false);
            try { sessionStorage.setItem('tags-talent-loaded', '1'); } catch { /* ignore */ }
            document.body.style.overflow = '';
        }, 2400);
        return () => { clearTimeout(t); document.body.style.overflow = ''; };
    }, [show]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div key="pre" className="fixed inset-0 z-[100] flex" exit={{ transition: { duration: 1.1 } }}>
                    {Array.from({ length: COLS }).map((_, i) => (
                        <motion.div
                            key={i}
                            className="h-full flex-1 bg-navy-900"
                            exit={{ y: '-100%' }}
                            transition={{ duration: 0.8, ease: easeInOut, delay: i * 0.07 }}
                        />
                    ))}
                    <motion.div exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.4 }} className="absolute inset-0 flex flex-col items-center justify-center text-white">
                        <motion.span
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
                            className="grid h-20 w-20 place-items-center rounded-3xl bg-white shadow-teal"
                        >
                            <img src={mark} alt="" className="h-12 w-12" />
                        </motion.span>
                        <p className="mt-8 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                            {line.split('').map((ch, i) => (
                                <motion.span key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.025, duration: 0.4, ease }} className="inline-block whitespace-pre">
                                    {ch}
                                </motion.span>
                            ))}
                        </p>
                        <div className="mt-8 h-[3px] w-56 overflow-hidden rounded-full bg-white/15">
                            <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2, ease: 'easeInOut' }} className="h-full bg-gradient-to-r from-teal to-gold" />
                        </div>
                        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">Tech Advance Global Solutions</p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
