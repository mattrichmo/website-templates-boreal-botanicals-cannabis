"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Newsletter = () => {
    const container = useRef(null);
    const formRef = useRef(null);

    useGSAP(() => {
        gsap.from(formRef.current, {
            scrollTrigger: {
                trigger: container.current,
                start: "top 80%",
            },
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    }, { scope: container });

    return (
        <section ref={container} className="py-24 bg-secondary text-white relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-64 h-64 border border-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 border border-white rounded-full translate-x-1/3 translate-y-1/3"></div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <div className="inline-block px-4 py-1 mb-6 border border-primary/30 bg-primary/10 rounded-full font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    Join the Expedition
                </div>
                <h2 className="font-display font-bold text-4xl sm:text-6xl uppercase mb-6 tracking-tighter">
                    Secure Your <span className="text-primary italic">Intelligence</span>
                </h2>
                <p className="font-body text-gray-300 text-lg sm:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                    Subscribe to our field logs for exclusive provision alerts, botanical insights, and outpost updates.
                </p>

                <form
                    ref={formRef}
                    onSubmit={(e) => e.preventDefault()}
                    className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
                >
                    <input
                        type="email"
                        placeholder="RECEIVER ADDRESS (EMAIL)"
                        className="flex-grow bg-white/5 border border-white/20 px-6 py-4 font-mono text-sm uppercase tracking-widest focus:outline-none focus:border-primary focus:bg-white/10 transition-all text-white placeholder:text-gray-500"
                        required
                    />
                    <button
                        type="submit"
                        className="bg-primary hover:bg-white hover:text-secondary text-white font-display font-bold uppercase tracking-widest text-sm px-8 py-4 transition-all shadow-lg flex items-center justify-center gap-2 group whitespace-nowrap"
                    >
                        Initialize
                        <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">send</span>
                    </button>
                </form>

                <p className="mt-8 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    *By subscribing, you agree to receive digital dispatches. Unsubscribe anytime.
                </p>
            </div>
        </section>
    );
};

export default Newsletter;
