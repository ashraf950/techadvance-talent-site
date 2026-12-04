import React from 'react';
import Reveal from './Reveal';
import SplitText from './SplitText';

const SectionTitle = ({ eyebrow, title, sub, align = 'left', light = false, className = '' }) => (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
        {eyebrow && (
            <Reveal>
                <span className={light ? 'eyebrow-light' : 'eyebrow'}>
                    <span className={`h-[2px] w-6 rounded ${light ? 'bg-teal-100' : 'bg-teal'}`} />
                    {eyebrow}
                </span>
            </Reveal>
        )}
        <h2 className={`mt-4 text-[38px] font-extrabold leading-[1.05] sm:text-5xl lg:text-[58px] ${light ? 'text-white' : 'text-navy-900'}`}>
            <SplitText inView stagger={0.04}>{title}</SplitText>
        </h2>
        {sub && (
            <Reveal delay={0.15}>
                <p className={`mt-5 text-lg leading-relaxed ${align === 'center' ? 'mx-auto' : ''} max-w-2xl ${light ? 'text-white/70' : 'text-slate-mute'}`}>{sub}</p>
            </Reveal>
        )}
    </div>
);

export default SectionTitle;
