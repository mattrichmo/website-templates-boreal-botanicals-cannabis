import React from 'react';
import Image from 'next/image';

const ShopHero = () => {
    return (
        <header className="bg-secondary relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10"></div>
                <Image
                    alt="Topographic map texture background"
                    className="object-cover opacity-30 mix-blend-overlay"
                    src="/images/local/6487f22d2669388af79bfa4b537c086f.png"
                    fill
                    priority
                />
                <div className="absolute inset-0 bg-[url('/images/local/020c795e10a55e0d2410d5451b759c4d.png')] opacity-10"></div>
            </div>
            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="flex flex-col items-center text-center">
                    <div className="inline-block px-3 py-1 mb-4 border border-primary text-primary font-display font-bold uppercase tracking-[0.2em] text-xs bg-black/20 backdrop-blur-sm">
                        Inventory Status: Stocked
                    </div>
                    <h1 className="font-display font-bold text-5xl sm:text-6xl text-white uppercase tracking-tighter mb-4 shadow-black drop-shadow-md">
                        The Supply <span className="text-primary">Cache</span>
                    </h1>
                    <p className="font-body text-xl text-gray-300 max-w-2xl leading-relaxed">
                        Browse our current provisions. Essential goods for your downtime, sourced from the finest growers in the province.
                    </p>
                </div>
            </div>
        </header>
    );
};

export default ShopHero;
