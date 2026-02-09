"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Outpost = () => {
    const container = useRef(null);
    const textSection = useRef(null);
    const mapSection = useRef(null);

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

        gsap.from(mapSection.current, {
            scrollTrigger: {
                trigger: container.current,
                start: "top 75%",
            },
            scale: 0.95,
            opacity: 0,
            duration: 1.2,
            delay: 0.2,
            ease: "power3.out"
        });
    }, { scope: container });

    return (
        <section ref={container} className="py-24 bg-secondary text-white relative overflow-hidden" id="outpost">
            <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: "url('/images/local/0f5d7ced30928b524c553c78114e285c.png')" }}></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div ref={textSection} className="order-2 lg:order-1">
                        <div className="inline-block px-3 py-1 mb-4 border border-primary text-primary font-display font-bold uppercase tracking-[0.2em] text-xs">
                            Location
                        </div>
                        <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase tracking-tighter mb-6">Find The Outpost</h2>
                        <p className="font-body text-xl text-gray-300 mb-8 max-w-md">
                            Our flagship store is located in the heart of the city, designed as a refuge from the concrete jungle. Come in, check the map, and stock up.
                        </p>
                        <div className="space-y-6 mb-10">
                            <div className="flex items-start">
                                <span className="material-icons text-primary mr-4 mt-1">place</span>
                                <div>
                                    <h4 className="font-display font-bold text-lg uppercase">Coordinates</h4>
                                    <p className="font-body text-gray-300">123 Queen Street West<br />Toronto, ON M5V 2A2</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <span className="material-icons text-primary mr-4 mt-1">schedule</span>
                                <div>
                                    <h4 className="font-display font-bold text-lg uppercase">Operating Hours</h4>
                                    <p className="font-body text-gray-300">Mon-Sun: 10:00 AM - 10:00 PM<br />Holidays: Check our social feed</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <span className="material-icons text-primary mr-4 mt-1">phone</span>
                                <div>
                                    <h4 className="font-display font-bold text-lg uppercase">Comms</h4>
                                    <p className="font-body text-gray-300">(416) 555-0199<br />basecamp@borealbotanicals.ca</p>
                                </div>
                            </div>
                        </div>
                        <button className="bg-white text-secondary px-8 py-3 font-display font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors">
                            Get Directions
                        </button>
                    </div>
                    <div ref={mapSection} className="order-1 lg:order-2 h-96 lg:h-[600px] w-full relative stitched-border bg-gray-800 overflow-hidden group">
                        <div className="absolute inset-0 opacity-60 mix-blend-overlay z-10 pointer-events-none bg-[url('/images/local/a4c696b7bfceda3268718164cd81d121.png')]"></div>
                        <iframe
                            allowFullScreen={true}
                            className="group-hover:filter-none transition-all duration-700"
                            height="100%"
                            loading="lazy"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2886.436495572887!2d-79.38706368450198!3d43.64999597912165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b34c9c2299831%3A0xc3c40f55e090623d!2sQueen%20St%20W%2C%20Toronto%2C%20ON!5e0!3m2!1sen!2sca!4v1645564858921!5m2!1sen!2sca"
                            style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(85%)' }}
                            width="100%"
                        ></iframe>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20">
                            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center animate-ping absolute"></div>
                            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center relative shadow-xl border-2 border-white">
                                <span className="material-symbols-outlined">forest</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Outpost;
