"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const container = useRef<HTMLElement>(null);
    const bgImage = useRef<HTMLImageElement>(null);
    const textContent = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Parallax Background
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

        // Intro Animation
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(bgImage.current,
            { scale: 1.1, opacity: 0 },
            { scale: 1, opacity: 0.6, duration: 1.5 }
        )
            .fromTo(textContent.current!.children,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.1 },
                "-=1"
            );

    }, { scope: container });

    return (
        <header ref={container} className="relative bg-secondary h-[85vh] flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0 h-full w-full">
                <Image
                    ref={bgImage}
                    alt="Rustic table with lantern, map, and jar in a cabin setting"
                    className="object-cover opacity-60"
                    src="/images/local/b599a10b6bf9efb79f40a3f016fc112f.png"
                    fill
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-transparent to-transparent"></div>
            </div>

            <div ref={textContent} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left w-full">
                <div className="max-w-2xl">
                    <div className="inline-block px-3 py-1 mb-4 border border-primary/50 bg-black/30 backdrop-blur-sm text-primary font-display font-bold uppercase tracking-[0.2em] text-sm rounded">
                        Est. Toronto • 2024
                    </div>
                    <h1 className="font-display font-bold text-6xl sm:text-7xl lg:text-8xl text-white uppercase leading-[0.9] tracking-tighter mb-8 drop-shadow-lg">
                        Provisions <br />
                        <span className="text-primary">For The</span> <br />
                        Downtime
                    </h1>
                    <p className="font-body text-xl text-gray-200 mb-10 max-w-lg leading-relaxed drop-shadow-md">
                        Curated cannabis goods for the modern explorer. Prepare for your next expedition into the wild or the mind.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link href="/shop" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-display font-bold text-lg uppercase tracking-widest hover:bg-orange-700 transition-all shadow-lg transform hover:-translate-y-1">
                            Start Exploring
                        </Link>
                        <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-display font-bold text-lg uppercase tracking-widest hover:bg-white hover:text-secondary transition-all">
                            Find an Outpost
                        </Link>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
                <span className="material-icons text-white text-4xl opacity-75">keyboard_arrow_down</span>
            </div>
        </header>
    );
};

export default Hero;
