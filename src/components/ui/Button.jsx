import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const variants = {
    primary: 'bg-navy-900 text-white hover:shadow-navy',
    teal: 'bg-teal text-white shadow-teal',
    outline: 'bg-white text-navy-900 border border-slate-line hover:border-navy-900/30 shadow-card',
    white: 'bg-white text-navy-900',
    ghost: 'bg-white/10 text-white border border-white/25 backdrop-blur hover:bg-white/20',
};
const fills = {
    primary: 'bg-teal',
    teal: 'bg-navy-900',
    outline: 'bg-navy-900',
    white: 'bg-gold',
    ghost: 'bg-white',
};
const fillText = { primary: 'group-hover/b:text-white', teal: 'group-hover/b:text-white', outline: 'group-hover/b:text-white', white: 'group-hover/b:text-navy-900', ghost: 'group-hover/b:text-navy-900' };
const sizes = { sm: 'h-10 px-4 text-sm', md: 'h-12 px-6 text-[15px]', lg: 'h-14 px-7 text-base' };

/** Magnetic button with a circular colour fill that grows from the bottom on hover. */
const Button = ({ children, to, href, variant = 'primary', size = 'md', className = '', icon, full = false, ...props }) => {
    const ref = useRef(null);
    const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.3 });
    const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.3 });
    const onMove = (e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - r.left - r.width / 2) * 0.2);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
    };
    const reset = () => { x.set(0); y.set(0); };

    const cls = `group/b relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal/30 disabled:pointer-events-none disabled:opacity-60 ${sizes[size]} ${variants[variant]} ${full ? 'w-full' : ''} ${className}`;
    const inner = (
        <>
            <span className={`absolute left-1/2 top-full -z-10 aspect-square w-[160%] -translate-x-1/2 rounded-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:-translate-y-[60%] ${fills[variant]}`} />
            <span className={`relative transition-colors duration-300 ${fillText[variant]}`}>{children}</span>
            {icon && <span className={`relative transition-all duration-300 group-hover/b:translate-x-1 ${fillText[variant]}`}>{icon}</span>}
        </>
    );
    let el;
    if (to) el = <Link to={to} className={cls} {...props}>{inner}</Link>;
    else if (href) el = <a href={href} className={cls} {...props}>{inner}</a>;
    else el = <button className={cls} {...props}>{inner}</button>;
    return (
        <motion.span ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x, y }} className={`inline-flex ${full ? 'w-full' : ''}`} data-cursor="hide">
            {el}
        </motion.span>
    );
};

export default Button;
