"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Manifesto = () => {
    const container = useRef(null);

    useGSAP(() => {
        // Text Reveal
        gsap.from(".manifesto-text p", {
            scrollTrigger: {
                trigger: ".manifesto-text",
                start: "top 80%",
            },
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power2.out"
        });

        // Cards Stagger
        gsap.from(".feature-card", {
            scrollTrigger: {
                trigger: ".feature-grid",
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.2)"
        });
    }, { scope: container });

    return (
        <section ref={container} className="py-24 bg-background-light relative">
            <div className="absolute inset-0 bg-paper-pattern opacity-40 mix-blend-multiply pointer-events-none"></div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="material-icons text-primary text-4xl mb-4">terrain</span>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tight text-secondary mb-6">The Manifesto</h2>
                    <div className="w-24 h-1 bg-primary mx-auto"></div>
                </div>

                <div className="manifesto-text prose prose-lg prose-stone mx-auto font-body text-lg sm:text-xl leading-relaxed text-center">
                    <p className="mb-8 text-secondary/80">
                        We believe the city is just a basecamp. The real journey happens when you disconnect. Boreal Botanicals was founded on the idea that the best experiences aren&apos;t found on a screen, but in the quiet rustle of pine needles and the crackle of a campfire.
                    </p>
                    <p className="mb-8 font-bold italic text-secondary">
                        &quot;Nature never hurries, yet everything is accomplished.&quot;
                    </p>
                    <p className="text-secondary/80">
                        Whether you&apos;re scaling a literal mountain or just navigating the valleys of your week, our provisions are hand-selected to help you find your bearings. We source rugged, reliable strains and goods for those who seek the path less traveled.
                    </p>
                </div>

                <div className="feature-grid mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="feature-card p-6 border border-secondary/10 rounded-lg bg-parchment shadow-sm">
                        <span className="material-icons text-primary text-4xl mb-4">explore</span>
                        <h3 className="font-display font-bold text-xl uppercase mb-2">Curated Selection</h3>
                        <p className="text-sm text-secondary/60">Hand-picked strains for every elevation.</p>
                    </div>
                    <div className="feature-card p-6 border border-secondary/10 rounded-lg bg-parchment shadow-sm">
                        <span className="material-icons text-primary text-4xl mb-4">eco</span>
                        <h3 className="font-display font-bold text-xl uppercase mb-2">Natural Origins</h3>
                        <p className="text-sm text-secondary/60">Sourced from growers who respect the earth.</p>
                    </div>
                    <div className="feature-card p-6 border border-secondary/10 rounded-lg bg-parchment shadow-sm">
                        <span className="material-icons text-primary text-4xl mb-4">backpack</span>
                        <h3 className="font-display font-bold text-xl uppercase mb-2">Adventure Ready</h3>
                        <p className="text-sm text-secondary/60">Packaged to go wherever you go.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Manifesto;
