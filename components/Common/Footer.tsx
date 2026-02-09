
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
    return (
        <footer className="bg-background-dark text-white pt-20 pb-12 border-t border-white/10 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="material-icons text-primary text-3xl">forest</span>
                            <span className="font-display font-bold text-2xl uppercase tracking-tighter">Boreal Botanicals</span>
                        </div>
                        <p className="font-body text-gray-400 text-sm leading-relaxed">
                            Supplying the adventurous spirit with high-quality cannabis products. Rooted in Toronto, inspired by the North.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <Link className="text-gray-400 hover:text-primary transition-colors" href="#"><i className="material-icons">facebook</i></Link>
                            <Link className="text-gray-400 hover:text-primary transition-colors" href="#"><i className="material-icons">camera_alt</i></Link>
                            <Link className="text-gray-400 hover:text-primary transition-colors" href="#"><i className="material-icons">alternate_email</i></Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-lg uppercase text-primary mb-6">Explore</h4>
                        <ul className="space-y-3 font-body text-gray-400">
                            <li><Link className="hover:text-white transition-colors" href="#">Shop All</Link></li>
                            <li><Link className="hover:text-white transition-colors" href="#">Flower</Link></li>
                            <li><Link className="hover:text-white transition-colors" href="#">Edibles</Link></li>
                            <li><Link className="hover:text-white transition-colors" href="#">Gear</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-lg uppercase text-primary mb-6">Basecamp</h4>
                        <ul className="space-y-3 font-body text-gray-400">
                            <li><Link className="hover:text-white transition-colors" href="/about">Our Story</Link></li>
                            <li><Link className="hover:text-white transition-colors" href="/journal">The Journal</Link></li>
                            <li><Link className="hover:text-white transition-colors" href="/contact">Contact</Link></li>
                            <li><Link className="hover:text-white transition-colors" href="#">FAQ</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-lg uppercase text-primary mb-6">Join The Club</h4>
                        <p className="font-body text-gray-400 text-sm mb-4">Subscribe for new drop alerts and field notes.</p>
                        <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
                            <input className="bg-white/5 border border-white/20 text-white placeholder-gray-500 px-4 py-2 focus:outline-none focus:border-primary transition-colors rounded-none" placeholder="Email Address" type="email" />
                            <button className="bg-primary text-white font-display font-bold uppercase tracking-widest px-4 py-2 hover:bg-orange-700 transition-colors" type="submit">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                        <Image
                            alt="Ontario Authorized Retailer Seal"
                            className="h-10 w-auto opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all invert"
                            src="/images/local/cba2ba009f460fa4932a7f33d60e23ba.png"
                            width={120}
                            height={40}
                        />
                    </div>
                    <div className="text-gray-500 text-xs font-body text-center md:text-right">
                        <p>© 2024 Boreal Botanicals. All rights reserved.</p>
                        <div className="flex gap-4 justify-center md:justify-end mt-2">
                            <Link className="hover:text-white" href="#">Privacy Policy</Link>
                            <Link className="hover:text-white" href="#">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-secondary text-white text-center py-2 uppercase text-[10px] font-display tracking-widest border-t-4 border-primary mt-12">
                Keep out of reach of children
            </div>
        </footer>
    );
};

export default Footer;
