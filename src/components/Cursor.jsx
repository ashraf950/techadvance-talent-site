import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/** Dot + trailing ring cursor. Grows on links/buttons; shows a label on [data-cursor-label]. */
const Cursor = () => {
    const [enabled] = useState(() => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches);
    const [state, setState] = useState({ hover: false, label: '', hidden: false, down: false });
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const rx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.5 });
    const ry = useSpring(y, { stiffness: 350, damping: 30, mass: 0.5 });

    useEffect(() => {
        if (!enabled) return;
        document.documentElement.classList.add('has-cursor');

        const move = (e) => {
            x.set(e.clientX);
            y.set(e.clientY);
            const t = e.target instanceof Element ? e.target : null;
            const labelEl = t?.closest('[data-cursor-label]');
            const hideEl = t?.closest('[data-cursor="hide"]');
            const interactive = t?.closest('a, button, input, textarea, select, label, [role="button"]');
            setState((s) => {
                const next = {
                    ...s,
                    label: labelEl ? labelEl.getAttribute('data-cursor-label') : '',
                    hover: !!interactive,
                    hidden: !!hideEl && !labelEl,
                };
                return next.label === s.label && next.hover === s.hover && next.hidden === s.hidden ? s : next;
            });
        };
        const down = () => setState((s) => ({ ...s, down: true }));
        const up = () => setState((s) => ({ ...s, down: false }));
        const leave = () => { x.set(-100); y.set(-100); };

        window.addEventListener('mousemove', move);
        window.addEventListener('mousedown', down);
        window.addEventListener('mouseup', up);
        document.addEventListener('mouseleave', leave);
        return () => {
            document.documentElement.classList.remove('has-cursor');
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mousedown', down);
            window.removeEventListener('mouseup', up);
            document.removeEventListener('mouseleave', leave);
        };
    }, [enabled, x, y]);

    if (!enabled) return null;
    const size = state.label ? 96 : state.hover ? 56 : 36;

    return (
        <>
            <motion.div
                style={{ x: rx, y: ry }}
                className="pointer-events-none fixed left-0 top-0 z-[200]"
                aria-hidden
            >
                <motion.div
                    animate={{
                        width: size, height: size,
                        opacity: state.hidden ? 0 : 1,
                        scale: state.down ? 0.85 : 1,
                        backgroundColor: state.label ? 'rgba(15,181,166,1)' : state.hover ? 'rgba(15,181,166,0.10)' : 'rgba(15,181,166,0)',
                        borderColor: state.label ? 'rgba(15,181,166,1)' : 'rgba(15,181,166,0.5)',
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    style={{ translateX: '-50%', translateY: '-50%' }}
                    className="grid place-items-center rounded-full border"
                >
                    {state.label && (
                        <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className="font-display text-xs font-semibold text-white">
                            {state.label}
                        </motion.span>
                    )}
                </motion.div>
            </motion.div>
            <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[201]" aria-hidden>
                <motion.div animate={{ scale: state.label || state.hidden ? 0 : 1 }} style={{ translateX: '-50%', translateY: '-50%' }} className="h-1.5 w-1.5 rounded-full bg-teal" />
            </motion.div>
        </>
    );
};

export default Cursor;
