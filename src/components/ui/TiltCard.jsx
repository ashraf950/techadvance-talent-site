import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/** 3D tilt + moving sheen on hover. */
const TiltCard = ({ children, className = '', max = 8, ...rest }) => {
    const ref = useRef(null);
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 200, damping: 20 });
    const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 200, damping: 20 });
    const sheen = useTransform([px, py], ([a, b]) => `radial-gradient(500px circle at ${a * 100}% ${b * 100}%, rgba(255,255,255,.65), transparent 45%)`);

    const onMove = (e) => {
        const r = ref.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
    };
    const onLeave = () => { px.set(0.5); py.set(0.5); };

    return (
        <motion.div
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
            className={`group relative ${className}`}
            {...rest}
        >
            {children}
            <motion.div style={{ background: sheen }} className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100" />
        </motion.div>
    );
};

export default TiltCard;
