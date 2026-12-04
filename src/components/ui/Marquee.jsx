import React from 'react';

/** Infinite marquee (content is duplicated; track moves by -50%). Pauses on hover. */
const Marquee = ({ children, reverse = false, speed = 40, className = '' }) => (
    <div className={`group flex overflow-hidden mask-x ${className}`}>
        <div
            className={`flex w-max shrink-0 items-center ${reverse ? 'animate-marquee-rev' : 'animate-marquee'} group-hover:[animation-play-state:paused]`}
            style={{ animationDuration: `${speed}s` }}
        >
            <div className="flex shrink-0 items-center">{children}</div>
            <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
        </div>
    </div>
);

export default Marquee;
