"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const JournalHero = () => {
    const container = useRef(null);
    const content = useRef(null);

    useGSAP(() => {
        gsap.from(content.current, {
            y: 30,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        });
    }, { scope: container });

    return (
        <header ref={container} className="relative py-20 bg-secondary text-white overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-20 texture-overlay"></div>
            <div ref={content} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <div className="inline-block px-3 py-1 mb-4 border border-primary text-primary font-display font-bold uppercase tracking-[0.2em] text-xs">
                    The Boreal Journal
                </div>
                <h1 className="font-display font-bold text-5xl sm:text-7xl uppercase tracking-tighter mb-6">Field Notes</h1>
                <p className="font-body text-xl text-gray-300 max-w-2xl mx-auto">
                    Insights from the basecamp. Educational deep-dives, community highlights, and the science of the wild.
                </p>
            </div>
        </header>
    );
};

export default JournalHero;
