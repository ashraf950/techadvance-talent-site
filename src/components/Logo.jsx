import React from 'react';
import { Link } from 'react-router-dom';
import mark from '../assets/logo-mark.png';

const Logo = ({ light = false, onClick }) => (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3" aria-label="Tech Advance Global Solutions — home">
        <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-white shadow-card ring-1 ring-slate-line transition-transform duration-500 group-hover:rotate-[-8deg]">
            <img src={mark} alt="" className="h-7 w-7 object-contain" />
        </span>
        <span className="leading-none">
            <span className={`block font-display text-[18px] font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>
                Tech<span className="text-teal">Advance</span>
            </span>
            <span className={`mt-1 block font-mono text-[9px] uppercase tracking-[0.26em] ${light ? 'text-white/55' : 'text-slate-mute'}`}>Global Solutions</span>
        </span>
    </Link>
);

export default Logo;
