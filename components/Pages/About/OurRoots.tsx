"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const OurRoots = () => {
    const container = useRef(null);
    const textSection = useRef(null);
    const imageSection = useRef(null);

    useGSAP(() => {
        gsap.from(textSection.current, {
            scrollTrigger: {
                trigger: container.current,
                start: "top 75%",
            },
            x: -50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        gsap.from(imageSection.current, {
            scrollTrigger: {
                trigger: container.current,
                start: "top 75%",
            },
            x: 50,
            opacity: 0,
            rotation: 5,
            duration: 1.2,
            ease: "power3.out",
            delay: 0.2
        });
    }, { scope: container });

    return (
        <section ref={container} className="py-20 lg:py-28 bg-[#F3F4F6] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div ref={textSection} className="order-2 lg:order-1">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="font-display text-6xl text-primary/20 font-bold select-none">01</span>
                            <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase text-secondary dark:text-white tracking-tight">Our Roots</h2>
                        </div>
                        <div className="prose prose-lg prose-stone dark:prose-invert font-body text-lg leading-relaxed text-secondary/80">
                            <p className="mb-6 first-letter:text-5xl first-letter:font-display first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]">
                                Nestled in the historic Roncesvalles neighborhood, Boreal Botanicals began not as a store, but as an idea shared between friends on a backcountry canoe trip. We wanted to bring the grounded, restorative feeling of the Canadian wilderness into the city.
                            </p>
                            <p className="mb-6">
                                Roncesvalles, with its village feel and tree-lined streets, was the natural habitat for our flagship outpost. We stripped back the drywall to reveal the original brick, reclaimed barn wood from Prince Edward County for our shelving, and designed a space that feels less like a retail store and more like a trapper&apos;s cabin or a naturalist&apos;s study.
                            </p>
                            <p>
                                Here, time slows down. We invite you to browse our &apos;field guide&apos; of products with the same curiosity you&apos;d bring to a forest trail.
                            </p>
                        </div>
                        <div className="mt-8 pt-8 border-t border-secondary/20 flex items-center gap-4">
                            <span className="material-symbols-outlined text-primary text-3xl">nature_people</span>
                            <span className="font-display font-bold uppercase tracking-widest text-sm text-secondary">Established 2024 • Toronto, ON</span>
                        </div>
                    </div>
                    <div ref={imageSection} className="order-1 lg:order-2 relative">
                        <div className="handbook-border bg-[#FDFBF7] shadow-xl rotate-1 transform transition-transform hover:rotate-0 duration-500">
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full z-0"></div>
                            <Image
                                alt="Botanical Pine Illustration"
                                src="/images/local/bb9fb38bd0f544cde435efe892319e02.png"
                                width={600}
                                height={800}
                                className="relative z-10 w-full h-auto grayscale contrast-125 sepia-[.3] mix-blend-multiply opacity-90"
                            />
                            <div className="mt-4 font-display text-xs uppercase tracking-widest text-center text-gray-500 border-t border-gray-300 pt-2">
                                Fig 1.1: Pinus strobus (Eastern White Pine)
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OurRoots;
