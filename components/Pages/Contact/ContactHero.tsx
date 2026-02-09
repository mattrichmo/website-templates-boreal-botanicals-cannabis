"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const ContactHero = () => {
    const container = useRef(null);
    const mapContainer = useRef(null);

    useGSAP(() => {
        gsap.from(mapContainer.current, {
            scale: 1.1,
            opacity: 0,
            duration: 1.5,
            ease: "power2.out"
        });
    }, { scope: container });

    return (
        <div ref={container} className="lg:col-span-7 relative border-r border-white/10 flex flex-col">
            <div ref={mapContainer} className="flex-grow w-full relative h-[50vh] lg:h-auto overflow-hidden bg-[#121813] group">
                <iframe
                    allowFullScreen={true}
                    className="absolute inset-0 w-full h-full opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                    height="100%"
                    loading="lazy"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.198906734105!2d-79.45266938450256!3d43.64410627912163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b343a41852c93%3A0x6a0a09e0339d6756!2sRoncesvalles%20Ave%2C%20Toronto%2C%20ON!5e0!3m2!1sen!2sca!4v1620000000000!5m2!1sen!2sca"
                    style={{ border: 0, filter: 'grayscale(100%) invert(92%) hue-rotate(180deg) brightness(85%) contrast(90%)' }}
                    width="100%"
                ></iframe>
                <div className="absolute top-4 left-4 bg-background-dark/80 backdrop-blur-md border border-primary/30 p-4 shadow-xl max-w-xs">
                    <div className="text-primary font-display font-bold uppercase tracking-widest text-xs mb-1">Sector 4</div>
                    <h2 className="font-display font-bold text-2xl uppercase text-white tracking-tight">Roncesvalles</h2>
                    <div className="w-full h-0.5 bg-primary/50 my-2"></div>
                    <p className="font-mono text-xs text-gray-400">43.6515° N, 79.4516° W</p>
                </div>
            </div>
            <div className="bg-secondary/90 border-t border-white/10 p-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-white">
                <div>
                    <div className="flex items-center gap-2 text-primary mb-2">
                        <span className="material-icons">place</span>
                        <span className="font-mono uppercase text-xs tracking-widest">Coordinates</span>
                    </div>
                    <h3 className="font-display font-bold text-3xl uppercase tracking-tighter">
                        325 Roncesvalles Ave<br />
                        <span className="text-gray-400 text-2xl">Toronto, ON M6R 2M6</span>
                    </h3>
                </div>
                <div>
                    <div className="flex items-center gap-2 text-primary mb-2">
                        <span className="material-icons">schedule</span>
                        <span className="font-mono uppercase text-xs tracking-widest">Operation Time</span>
                    </div>
                    <div className="flex flex-col font-display font-bold text-2xl uppercase tracking-wide">
                        <div className="flex justify-between w-full max-w-xs border-b border-white/10 py-1">
                            <span>Mon - Sun</span>
                            <span className="text-primary">0900h - 2300h</span>
                        </div>
                        <div className="text-sm font-body text-gray-400 normal-case mt-2 italic tracking-normal">
                            &quot;Early riser or night owl, the trail is open.&quot;
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactHero;
