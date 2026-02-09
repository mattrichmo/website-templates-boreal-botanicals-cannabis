import React from 'react';

const CategoriesHero = () => {
    return (
        <section className="relative bg-secondary py-16 border-b-4 border-primary">
            <div className="absolute inset-0 bg-[url('/images/local/5a1057bf935441d47944f5d565b32b1e.png')] opacity-20 mix-blend-overlay"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <div className="inline-block px-4 py-1 mb-6 border-2 border-primary/50 bg-black/40 backdrop-blur-md text-primary font-display font-bold uppercase tracking-[0.3em] text-sm rounded shadow-lg">
                    Outpost Directory
                </div>
                <h1 className="font-display font-bold text-5xl sm:text-6xl text-white uppercase leading-none tracking-tight mb-4 drop-shadow-xl">
                    Provision Categories
                </h1>
                <p className="font-body text-xl text-gray-300 max-w-2xl mx-auto border-t border-primary/30 pt-6 mt-6">
                    Select a sector below to explore our curated inventory.
                </p>
            </div>
        </section>
    );
};

export default CategoriesHero;
