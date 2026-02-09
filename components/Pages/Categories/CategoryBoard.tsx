import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const categories = [
    {
        title: 'The Flower Bed',
        subtitle: 'Raw • Organic • Dried',
        image: '/images/local/bea75c6ac7cee93508d5c6325c8122cc.png',
        overlayColor: 'bg-green-900/40',
        btnText: 'View Strains'
    },
    {
        title: 'Pre-Rolled Rations',
        subtitle: 'Ready • Portable • Quick',
        image: '/images/local/a6a0ed6190dda2181903a1e89e25e4b0.png',
        overlayColor: 'bg-amber-900/40',
        btnText: 'Open Pack'
    },
    {
        title: 'Edible Provisions',
        subtitle: 'Sustenance • Taste • Effect',
        image: '/images/local/977a032260bec14550ba447aaf2ec32e.png',
        overlayColor: 'bg-red-900/30',
        btnText: 'Browse Goods'
    },
    {
        title: 'Concentrated Resin',
        subtitle: 'Potent • Pure • Extract',
        image: '/images/local/5973b54b03b9d4c5e87a41741df33fc3.png',
        overlayColor: 'bg-yellow-900/30',
        btnText: 'Inspect Oils'
    },
    {
        title: 'Topical Salves',
        subtitle: 'Relief • Balm • Restore',
        image: '/images/local/b599a10b6bf9efb79f40a3f016fc112f.png',
        overlayColor: 'bg-emerald-900/50',
        btnText: 'Apply Filters'
    },
    {
        title: 'Apparel & Gear',
        subtitle: 'Tools • Wear • Equip',
        image: '/images/local/0f5d7ced30928b524c553c78114e285c.png',
        overlayColor: 'bg-slate-800/60',
        btnText: 'Equip Self'
    }
];

const CategoryBoard = () => {
    return (
        <section className="py-12 bg-surface-light dark:bg-surface-dark relative">
            <div className="absolute inset-0 bg-paper-pattern opacity-40 mix-blend-multiply dark:mix-blend-soft-light pointer-events-none"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="bg-[#5D4037] p-4 sm:p-6 rounded-lg shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('/images/local/5a1057bf935441d47944f5d565b32b1e.png')] opacity-40 mix-blend-multiply pointer-events-none"></div>

                    {/* Decorative Screws */}
                    <div className="absolute top-4 left-4 w-4 h-4 rounded-full bg-[#3E2723] shadow-inner border border-[#8D6E63] flex items-center justify-center opacity-80"><div className="w-2 h-0.5 bg-[#1a1a1a] rotate-45"></div></div>
                    <div className="absolute top-4 right-4 w-4 h-4 rounded-full bg-[#3E2723] shadow-inner border border-[#8D6E63] flex items-center justify-center opacity-80"><div className="w-2 h-0.5 bg-[#1a1a1a] rotate-12"></div></div>
                    <div className="absolute bottom-4 left-4 w-4 h-4 rounded-full bg-[#3E2723] shadow-inner border border-[#8D6E63] flex items-center justify-center opacity-80"><div className="w-2 h-0.5 bg-[#1a1a1a] -rotate-12"></div></div>
                    <div className="absolute bottom-4 right-4 w-4 h-4 rounded-full bg-[#3E2723] shadow-inner border border-[#8D6E63] flex items-center justify-center opacity-80"><div className="w-2 h-0.5 bg-[#1a1a1a] -rotate-45"></div></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 relative z-10">
                        {categories.map((cat) => (
                            <Link
                                key={cat.title}
                                href="/shop"
                                className="group block relative h-80 sm:h-96 overflow-hidden rounded border-4 border-[#3E2723] shadow-inner bg-gray-900"
                            >
                                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                                    <Image
                                        alt={cat.title}
                                        className="object-cover opacity-60 mix-blend-overlay filter contrast-125 brightness-75"
                                        src={cat.image}
                                        fill
                                    />
                                    <div className={`absolute inset-0 ${cat.overlayColor} mix-blend-multiply`}></div>
                                </div>
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                                    <div className="w-full h-full border-2 border-white/20 flex flex-col items-center justify-center p-4 backdrop-blur-[2px] group-hover:backdrop-blur-0 transition-all duration-300">
                                        <h2 className="font-display font-bold text-4xl text-white uppercase tracking-tighter mb-2 drop-shadow-md group-hover:text-primary transition-colors">
                                            {cat.title}
                                        </h2>
                                        <div className="w-16 h-1 bg-primary mb-4 group-hover:w-24 transition-all duration-300"></div>
                                        <p className="font-stencil text-gray-200 text-lg uppercase tracking-wider opacity-90 bg-black/40 px-2 py-1">
                                            {cat.subtitle}
                                        </p>
                                        <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                            <span className="inline-flex items-center text-xs font-bold uppercase tracking-[0.2em] text-white border border-white px-4 py-2 hover:bg-white hover:text-black">
                                                {cat.btnText}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <p className="font-body text-sm text-gray-500 italic">
                        * All provisions are subject to availability at the physical outpost.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CategoryBoard;
