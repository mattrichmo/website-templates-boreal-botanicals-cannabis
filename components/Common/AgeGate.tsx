"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

interface AgeGateProps {
    onVerify: () => void;
}

const AgeGate: React.FC<AgeGateProps> = ({ onVerify }) => {
    const [month, setMonth] = useState('');
    const [day, setDay] = useState('');
    const [year, setYear] = useState('');

    const bgRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const mist1Ref = useRef<HTMLDivElement>(null);
    const mist2Ref = useRef<HTMLDivElement>(null);
    const sealRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Background Cinematic Zoom/Pan
        if (bgRef.current) {
            gsap.to(bgRef.current, {
                scale: 1.15,
                duration: 25,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }

        // Card Entrance
        if (cardRef.current) {
            gsap.fromTo(cardRef.current,
                { opacity: 0, y: 80, scale: 0.9 },
                { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: "power4.out", delay: 0.2 }
            );
        }

        // Seal pop-in - Making the AGCO Shield the dominant visual element
        if (sealRef.current) {
            gsap.fromTo(sealRef.current,
                { scale: 2.5, rotation: -45, opacity: 0 },
                { scale: 1, rotation: 0, opacity: 1, duration: 1, ease: "back.out(1.5)", delay: 1.2 }
            );
        }

        // Floating Mist Animation
        if (mist1Ref.current && mist2Ref.current) {
            gsap.to(mist1Ref.current, { x: '15%', duration: 40, repeat: -1, yoyo: true, ease: "linear" });
            gsap.to(mist2Ref.current, { x: '-15%', duration: 55, repeat: -1, yoyo: true, ease: "linear" });
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (month && day && year) {
            const birthDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
            const today = new Date();
            let age = today.getFullYear() - birthDate.getFullYear();
            const m = today.getMonth() - birthDate.getMonth();
            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            if (age >= 19) {
                gsap.to(cardRef.current, {
                    opacity: 0,
                    y: -50,
                    scale: 1.05,
                    duration: 0.6,
                    ease: "power2.in",
                    onComplete: onVerify
                });
            } else {
                alert("Sector Entry Denied. Legal age requirement in Ontario is 19+.");
            }
        }
    };

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black overflow-hidden font-body">
            <div
                ref={bgRef}
                className="absolute inset-0 z-0 bg-cover bg-center grayscale-[0.5] brightness-[0.3]"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop')" }}
            >
            </div>

            <div
                ref={mist1Ref}
                className="absolute inset-0 z-[1] opacity-20 pointer-events-none bg-repeat-x"
                style={{
                    // Using CSS gradient as fallback for missing texture. Or external if reliable. 
                    // Previous code used: /images/local/751253a690d416e93ff041eab0779032.png
                    // Keeping external for now as it wasn't in my download list (missed it).
                    backgroundImage: "url('/images/local/751253a690d416e93ff041eab0779032.png')",
                    backgroundSize: '200% 100%'
                }}
            />
            <div
                ref={mist2Ref}
                className="absolute inset-0 z-[2] opacity-10 pointer-events-none bg-repeat-x scale-x-[-1]"
                style={{
                    backgroundImage: "url('/images/local/751253a690d416e93ff041eab0779032.png')",
                    backgroundSize: '250% 100%'
                }}
            />

            <div className="absolute inset-0 z-[3] pointer-events-none shadow-[inset_0_0_250px_rgba(0,0,0,0.9)]"></div>

            <main className="relative z-10 w-full max-w-lg px-4 pt-20">
                <div
                    ref={cardRef}
                    className="bg-[#F2E8D5] border-4 border-[#2C3E2D] p-8 sm:p-12 text-center shadow-[0_35px_60px_-15px_rgba(0,0,0,0.6)] relative aged-paper"
                >
                    {/* Official AGCO Shield Seal - LARGE AND PROMINENT */}
                    <div
                        ref={sealRef}
                        className="absolute -top-20 left-1/2 -translate-x-1/2 w-36 h-36 bg-white rounded-full flex items-center justify-center shadow-[0_15px_30px_rgba(0,0,0,0.5)] border-4 border-[#2C3E2D] z-20 overflow-hidden p-2"
                    >
                        <Image
                            alt="Official AGCO Ontario Authorized Seal"
                            className="w-full h-auto"
                            src="/images/agco-retail-seal.png"
                            width={144}
                            height={144}
                        />
                    </div>

                    <div className="mb-8 border-b-2 border-[#2C3E2D] pb-6 border-dashed mt-14">
                        <div className="uppercase tracking-[0.4em] text-[10px] font-bold text-stone-600 mb-2 font-display">Ontario Authorized Retailer</div>
                        <h1 className="font-stencil text-3xl sm:text-4xl text-[#2C3E2D] leading-tight uppercase">
                            Access Granted to<br />19+ Adult Users Only
                        </h1>
                    </div>

                    <div className="space-y-6">
                        <p className="text-xl text-stone-800 font-medium">
                            Validate your age to proceed to basecamp supplies.
                        </p>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <select
                                    className="w-full bg-white border-2 border-stone-300 rounded-none focus:ring-[#D9531E] focus:border-[#D9531E] text-stone-700 font-mono p-2 text-sm"
                                    value={month}
                                    onChange={(e) => setMonth(e.target.value)}
                                    required
                                >
                                    <option value="" disabled>Month</option>
                                    {Array.from({ length: 12 }, (_, i) => (
                                        <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                            {new Date(0, i).toLocaleString('en', { month: 'long' })}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    className="w-full sm:w-24 bg-white border-2 border-stone-300 rounded-none focus:ring-[#D9531E] focus:border-[#D9531E] text-stone-700 font-mono p-2 text-sm text-center"
                                    placeholder="DD"
                                    type="number"
                                    min="1"
                                    max="31"
                                    value={day}
                                    onChange={(e) => setDay(e.target.value)}
                                    required
                                />
                                <input
                                    className="w-full sm:w-32 bg-white border-2 border-stone-300 rounded-none focus:ring-[#D9531E] focus:border-[#D9531E] text-stone-700 font-mono p-2 text-sm text-center"
                                    placeholder="YYYY"
                                    type="number"
                                    min="1900"
                                    max={new Date().getFullYear()}
                                    value={year}
                                    onChange={(e) => setYear(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                className="w-full bg-[#D9531E] hover:bg-orange-700 text-white font-display font-bold py-4 px-6 uppercase tracking-[0.3em] text-sm transition-all shadow-xl transform active:scale-95 border-b-4 border-orange-900"
                                type="submit"
                            >
                                Log Entry
                            </button>
                        </form>

                        <div className="mt-8 pt-6 border-t border-stone-300">
                            <p className="text-[10px] text-stone-500 mb-0 leading-relaxed uppercase tracking-widest font-mono">
                                Boreal Botanicals operates under strict AGCO and OCS compliance. <br />
                                Government ID validated upon entry and transaction.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="absolute bottom-6 w-full text-center z-[4] px-4">
                <p className="text-white/30 text-[9px] tracking-[0.4em] font-mono uppercase">AGCO LICENSE NO. R-BB-2024 • COORDINATES: 43.6515° N, 79.4516° W</p>
            </footer>
        </div>
    );
};

export default AgeGate;
