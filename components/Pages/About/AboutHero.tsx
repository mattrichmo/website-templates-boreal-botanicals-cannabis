"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutHero = () => {
    const container = useRef(null);
    const bgImage = useRef(null);
    const content = useRef(null);

    useGSAP(() => {
        // Parallax
        gsap.to(bgImage.current, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: container.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        // Intro
        gsap.from(content.current, {
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
            delay: 0.2
        });

    }, { scope: container });

    return (
        <header ref={container} className="relative h-[60vh] lg:h-[70vh] w-full overflow-hidden">
            <div className="absolute inset-0 z-0 h-full w-full">
                <Image
                    ref={bgImage}
                    alt="Boreal Botanicals Shop Interior with rustic shelving"
                    className="w-full h-full object-cover"
                    src="/images/local/c41f3863e00ec802f98a8cc1d5a3370c.png"
                    fill
                    priority
                />
                <div className="absolute inset-0 bg-secondary/40 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark via-transparent to-transparent"></div>
            </div>
            <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
                <div ref={content} className="max-w-4xl bg-white/10 backdrop-blur-md p-8 sm:p-12 border border-white/20 shadow-2xl">
                    <div className="inline-block px-4 py-1 mb-6 border border-primary bg-secondary text-white font-display font-bold uppercase tracking-[0.25em] text-sm">
                        Field Notes Vol. 1
                    </div>
                    <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-none tracking-tight mb-6 drop-shadow-lg">
                        Our Story
                    </h1>
                    <p className="font-body text-xl sm:text-2xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed">
                        A field guide to the origins, philosophy, and standards of Boreal Botanicals.
                    </p>
                </div>
            </div>
        </header>
    );
};

export default AboutHero;
