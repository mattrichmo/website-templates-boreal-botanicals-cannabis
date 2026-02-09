"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const PostSidebar = () => {
    const sidebar = useRef(null);

    useGSAP(() => {
        gsap.from(sidebar.current, {
            x: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            delay: 0.5
        });
    }, { scope: sidebar });

    return (
        <aside ref={sidebar} className="lg:w-1/3 space-y-12 lg:sticky lg:top-32 h-fit">
            <div className="bg-secondary text-white p-8 relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                    <span className="material-icons text-[150px]">verified</span>
                </div>
                <div className="relative z-10">
                    <div className="inline-block px-2 py-1 mb-4 border border-primary text-primary font-display font-bold uppercase tracking-[0.2em] text-[10px]">
                        Field Advisory
                    </div>
                    <h3 className="font-stencil text-3xl uppercase mb-6 leading-none">Ranger Guidelines</h3>
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <span className="material-icons text-primary text-3xl">hourglass_empty</span>
                            <div>
                                <h4 className="font-display font-bold uppercase text-lg leading-none mb-2">Measured Pacing</h4>
                                <p className="font-body text-sm text-gray-400">Biological latency varies. Allow 90 minutes before redosing provisions.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <span className="material-icons text-primary text-3xl">no_transfer</span>
                            <div>
                                <h4 className="font-display font-bold uppercase text-lg leading-none mb-2">Transit Safety</h4>
                                <p className="font-body text-sm text-gray-400">Do not operate machinery or navigations after deploying supplies.</p>
                            </div>
                        </div>
                    </div>
                    <a href="https://canada.ca" className="mt-10 block text-center py-4 border-2 border-white/20 hover:border-primary hover:text-primary transition-all font-display font-bold uppercase tracking-widest text-xs">Health Standards Archive</a>
                </div>
            </div>

            <div className="aged-paper p-8 border-t-4 border-secondary shadow-lg">
                <h4 className="font-display font-bold text-xl uppercase text-secondary mb-8 border-b-2 border-secondary/10 pb-4">Latest Archives</h4>
                <div className="space-y-6">
                    <Link href="/journal/science-terpenes" className="group block">
                        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Botany</p>
                        <h5 className="font-display font-bold text-lg uppercase text-secondary group-hover:text-primary transition-colors leading-tight">Understanding Terpenes</h5>
                    </Link>
                    <Link href="/journal/recipes-elixir" className="group block">
                        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Alchemy</p>
                        <h5 className="font-display font-bold text-lg uppercase text-secondary group-hover:text-primary transition-colors leading-tight">Lavender & Lemon Elixir</h5>
                    </Link>
                    <Link href="/journal/wellness-microdosing" className="group block">
                        <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Protocol</p>
                        <h5 className="font-display font-bold text-lg uppercase text-secondary group-hover:text-primary transition-colors leading-tight">Modern Micro-dosing</h5>
                    </Link>
                </div>
                <Link href="/journal" className="mt-10 block text-center font-display font-bold uppercase text-xs tracking-widest border-b-2 border-secondary/5 pb-2 hover:text-primary transition-colors">View All Logs</Link>
            </div>
        </aside>
    );
};

export default PostSidebar;
