import React, { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/** Floating back-to-top button with a circular scroll-progress ring. */
const BackToTop = () => {
    const { scrollYProgress, scrollY } = useScroll();
    const [show, setShow] = useState(false);
    useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 700));
    return (
        <AnimatePresence>
            {show && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    whileHover={{ scale: 1.08 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    aria-label="Back to top"
                    className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-white shadow-float"
                >
                    <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
                        <circle cx="28" cy="28" r="25" fill="none" stroke="#E3E8F2" strokeWidth="3" />
                        <motion.circle cx="28" cy="28" r="25" fill="none" stroke="#0FB5A6" strokeWidth="3" strokeLinecap="round" style={{ pathLength: scrollYProgress }} />
                    </svg>
                    <ArrowUp className="h-5 w-5 text-navy-900" />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default BackToTop;
