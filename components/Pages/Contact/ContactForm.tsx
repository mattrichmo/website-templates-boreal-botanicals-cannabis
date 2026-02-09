"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const ContactForm = () => {
    const container = useRef(null);
    const form = useRef(null);

    useGSAP(() => {
        gsap.from(form.current, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            delay: 0.3
        });
    }, { scope: container });

    return (
        <div ref={container} className="lg:col-span-5 bg-background-dark/95 p-8 lg:p-16 flex flex-col justify-center relative">
            <div className="absolute top-0 right-0 p-4 opacity-20">
                <span className="material-icons text-9xl text-white">radar</span>
            </div>
            <div className="relative z-10 max-w-lg mx-auto w-full">
                <div className="mb-10">
                    <span className="inline-block border border-primary text-primary px-2 py-1 font-mono text-xs uppercase tracking-widest mb-4">Transmission</span>
                    <h1 className="font-display font-bold text-5xl lg:text-6xl uppercase text-white leading-none mb-4">
                        Send a <span className="text-primary">Flare</span>
                    </h1>
                    <p className="font-body text-gray-400 text-lg">
                        Have a question about our inventory or need guidance for your next trip? Send us a wire.
                    </p>
                </div>

                <form ref={form} className="space-y-6 bg-parchment p-8 text-black shadow-[8px_8px_0px_0px_rgba(217,83,30,0.5)] transform rotate-1 transition-transform hover:rotate-0 duration-300 aged-paper" onSubmit={(e) => e.preventDefault()}>
                    <div className="border-b-2 border-dashed border-stone-400 pb-2 mb-4 flex justify-between items-center">
                        <span className="font-display font-bold uppercase text-xl tracking-widest text-secondary">Official Report</span>
                        <span className="font-mono text-xs text-gray-600">FORM-BB-24</span>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-secondary uppercase font-display tracking-wider mb-1" htmlFor="name">Explorer Name</label>
                            <input className="block w-full border-0 border-b-2 border-secondary/30 bg-transparent focus:border-primary focus:ring-0 text-secondary placeholder-gray-400 font-mono" id="name" placeholder="Last Name, First Name" type="text" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-secondary uppercase font-display tracking-wider mb-1" htmlFor="email">Comms Channel (Email)</label>
                            <input className="block w-full border-0 border-b-2 border-secondary/30 bg-transparent focus:border-primary focus:ring-0 text-secondary placeholder-gray-400 font-mono" id="email" placeholder="explorer@basecamp.com" type="email" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-secondary uppercase font-display tracking-wider mb-1" htmlFor="subject">Subject</label>
                            <select className="block w-full border-0 border-b-2 border-secondary/30 bg-transparent focus:border-primary focus:ring-0 text-secondary font-mono" id="subject">
                                <option>General Inquiry</option>
                                <option>Product Availability</option>
                                <option>Feedback</option>
                                <option>Lost in the Woods</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-secondary uppercase font-display tracking-wider mb-1" htmlFor="message">Message Content</label>
                            <textarea className="block w-full border-2 border-secondary/10 bg-white/50 focus:border-primary focus:ring-0 text-secondary font-mono resize-none p-3" id="message" placeholder="TYPE MESSAGE HERE... STOP." rows={4}></textarea>
                        </div>
                    </div>

                    <div className="pt-6 border-t-2 border-dashed border-stone-400 mt-6 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <input className="rounded border-gray-400 text-primary focus:ring-primary bg-transparent" id="copy" type="checkbox" />
                            <label className="text-xs font-mono text-stone-600 uppercase" htmlFor="copy">HQ Copy</label>
                        </div>
                        <button className="bg-secondary text-white font-display font-bold uppercase tracking-widest px-6 py-3 hover:bg-primary transition-colors shadow-lg flex items-center gap-2" type="submit">
                            Transmit <span className="material-icons text-sm">send</span>
                        </button>
                    </div>
                </form>

                <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="bg-secondary/50 p-4 border border-white/5 backdrop-blur-sm">
                        <span className="material-icons text-primary mb-2">phone</span>
                        <p className="font-display font-bold text-white uppercase text-sm">Voice Line</p>
                        <a className="font-mono text-gray-400 hover:text-primary transition-colors text-sm" href="tel:4165550199">(416) 555-0199</a>
                    </div>
                    <div className="bg-secondary/50 p-4 border border-white/5 backdrop-blur-sm">
                        <span className="material-icons text-primary mb-2">alternate_email</span>
                        <p className="font-display font-bold text-white uppercase text-sm">Direct Wire</p>
                        <a className="font-mono text-gray-400 hover:text-primary transition-colors text-sm" href="mailto:radio@borealbotanicals.ca">radio@boreal.ca</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactForm;
