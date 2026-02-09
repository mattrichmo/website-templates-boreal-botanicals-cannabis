"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Sourcing = () => {
    const container = useRef(null);

    useGSAP(() => {
        gsap.from(".sourcing-card", {
            scrollTrigger: {
                trigger: container.current,
                start: "top 80%",
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        });
    }, { scope: container });

    return (
        <section ref={container} className="py-20 lg:py-28 bg-surface-light dark:bg-surface-dark border-y border-secondary/10 relative">
            <div className="absolute inset-0 bg-[url('/images/local/a4c696b7bfceda3268718164cd81d121.png')] opacity-10 pointer-events-none"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="font-display text-6xl text-primary/20 font-bold select-none block mb-2">02</span>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase text-secondary dark:text-white tracking-tight mb-6">Sourcing Methodology</h2>
                    <p className="font-body text-xl text-secondary/70 dark:text-gray-300">
                        Just as a seasoned forager knows where to look, we know where to source. Our philosophy is simple: Grown in Canadian Soil.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <div className="sourcing-card bg-white p-6 shadow-md border border-gray-200 relative group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                        <div className="h-48 mb-6 flex items-center justify-center bg-gray-50 p-4 border border-dashed border-gray-300">
                            <Image
                                alt="Cannabis Leaf Sketch"
                                className="h-full w-auto object-contain grayscale contrast-150 mix-blend-multiply opacity-80"
                                src="/images/local/50a777555e45cb2bf4d238267a8cb25e.png"
                                width={150}
                                height={150}
                            />
                        </div>
                        <h3 className="font-display font-bold text-xl uppercase mb-2 text-secondary">The Leaf</h3>
                        <p className="font-body text-sm text-gray-600">Fan leaves are the solar panels of the plant. We look for vibrant health indicating nutrient-rich soil.</p>
                    </div>
                    <div className="sourcing-card bg-white p-6 shadow-md border border-gray-200 relative group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                        <div className="h-48 mb-6 flex items-center justify-center bg-gray-50 p-4 border border-dashed border-gray-300">
                            <Image
                                alt="Trichome Macro Sketch"
                                className="h-full w-auto object-cover grayscale contrast-150 mix-blend-multiply opacity-80"
                                src="/images/local/3f7f0ac3963402ae1f5c6c2863d0745c.png"
                                width={150}
                                height={150}
                            />
                        </div>
                        <h3 className="font-display font-bold text-xl uppercase mb-2 text-secondary">The Trichome</h3>
                        <p className="font-body text-sm text-gray-600">Microscopic resin glands. The frostier, the better. This is where the terpenes and cannabinoids live.</p>
                    </div>
                    <div className="sourcing-card bg-white p-6 shadow-md border border-gray-200 relative group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                        <div className="h-48 mb-6 flex items-center justify-center bg-gray-50 p-4 border border-dashed border-gray-300">
                            <Image
                                alt="Roots Sketch"
                                className="h-full w-auto object-cover grayscale contrast-150 mix-blend-multiply opacity-80"
                                src="/images/local/f14fba672e8060ca3b506490c9d2cd3c.png"
                                width={150}
                                height={150}
                            />
                        </div>
                        <h3 className="font-display font-bold text-xl uppercase mb-2 text-secondary">The Soil</h3>
                        <p className="font-body text-sm text-gray-600">Living soil is key. We partner with LPs who utilize sustainable growing practices without harsh chemicals.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Sourcing;
