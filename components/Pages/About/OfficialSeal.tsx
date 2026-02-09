"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const OfficialSeal = () => {
    const container = useRef(null);
    const seal = useRef(null);

    useGSAP(() => {
        gsap.from(seal.current, {
            scrollTrigger: {
                trigger: container.current,
                start: "top 70%",
            },
            scale: 0.5,
            rotation: -15,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.5)"
        });

        gsap.from(".seal-content", {
            scrollTrigger: {
                trigger: container.current,
                start: "top 70%",
            },
            x: 50,
            opacity: 0,
            duration: 1,
            delay: 0.2,
            ease: "power2.out"
        });
    }, { scope: container });

    return (
        <section ref={container} className="py-24 bg-secondary text-white relative overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: "url('/images/local/711d532d93c9fd9a601471a8d431db12.png')" }}></div>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="stitched-border p-8 md:p-12 bg-surface-dark/90 backdrop-blur-sm">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div ref={seal} className="flex-shrink-0 relative group">
                            <div className="absolute inset-0 bg-white blur-xl opacity-10 group-hover:opacity-20 transition-opacity"></div>
                            <Image
                                alt="Ontario Authorized Retailer Seal"
                                className="w-48 h-auto relative z-10 invert drop-shadow-2xl"
                                src="/images/agco-retail-seal.png"
                                width={192}
                                height={192}
                            />
                        </div>
                        <div className="seal-content flex-1 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
                                <span className="font-display text-4xl text-primary font-bold select-none">03</span>
                                <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tighter">The Official Seal</h2>
                            </div>
                            <p className="font-body text-lg text-gray-300 mb-6 leading-relaxed">
                                Safety is the first rule of the trail. As an <strong>Ontario Authorized Retailer</strong>, Boreal Botanicals operates under strict regulations to ensure every product on our shelves is tested, traced, and trusted.
                            </p>
                            <p className="font-body text-gray-400 text-sm mb-8">
                                No mystery ingredients. No unknown origins. Just pure, government-regulated cannabis products you can rely on for your downtime. Look for the seal before you buy.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <div className="flex items-center text-sm text-gray-300">
                                    <span className="material-symbols-outlined text-primary mr-2">verified_user</span>
                                    Government Approved
                                </div>
                                <div className="flex items-center text-sm text-gray-300">
                                    <span className="material-symbols-outlined text-primary mr-2">science</span>
                                    Lab Tested
                                </div>
                                <div className="flex items-center text-sm text-gray-300">
                                    <span className="material-symbols-outlined text-primary mr-2">local_shipping</span>
                                    Legally Sourced
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OfficialSeal;
