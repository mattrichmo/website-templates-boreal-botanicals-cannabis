"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '../../../types';
import { mapShopifyProduct, ShopifyProduct } from '../../../utils/shopifyMapping';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FreshProvisions = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const container = useRef(null);

    useEffect(() => {
        fetch('/data/products.json')
            .then(res => res.json())
            .then(data => {
                const rawProducts: ShopifyProduct[] = data.products || [];
                // Slice first, then map to avoid mapping everything if not needed, 
                // but we need to map to get valid objects. 
                const mappedProducts = rawProducts.slice(0, 4).map(mapShopifyProduct);
                setProducts(mappedProducts);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to load products:', err);
                setLoading(false);
            });
    }, []);

    useGSAP(() => {
        if (!loading && products.length > 0) {
            const cards = gsap.utils.toArray(".product-card");

            // Initial set to prevent flash if needed, but gsap.from handles it
            gsap.set(cards, { autoAlpha: 0, y: 30 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 85%",
                    toggleActions: "play none none none",
                    once: true // Ensure it only plays once and stays there
                }
            });

            tl.to(cards, {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out",
                onComplete: () => {
                    ScrollTrigger.refresh();
                }
            });
        }
    }, { scope: container, dependencies: [loading, products] });

    if (loading) {
        return (
            <section className="py-24 bg-parchment text-center">
                <div className="font-display font-bold text-secondary/40 uppercase tracking-widest animate-pulse flex flex-col items-center gap-4">
                    <span className="material-symbols-outlined text-4xl">inventory_2</span>
                    Consulting Field Logs...
                </div>
            </section>
        );
    }

    return (
        <section ref={container} className="py-24 bg-parchment border-y border-secondary/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
                    <div>
                        <div className="inline-block px-3 py-1 mb-4 border border-secondary/20 font-mono text-[10px] uppercase tracking-widest text-secondary/60">
                            Supply Cache • Updated Daily
                        </div>
                        <h2 className="font-display font-bold text-4xl sm:text-5xl uppercase text-secondary tracking-tighter">Fresh Provisions</h2>
                        <p className="font-body text-secondary/60 mt-4 max-w-md text-lg">The latest artisanal harvests and curated supplies for the discerning traveler.</p>
                    </div>
                    <Link href="/shop" className="group inline-flex items-center font-display font-bold text-primary uppercase tracking-widest text-sm hover:text-secondary transition-all border-b-2 border-primary/20 hover:border-secondary/20 pb-1">
                        View Full Inventory
                        <span className="material-icons ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            className="product-card group relative bg-white p-6 shadow-sm hover:shadow-2xl transition-all duration-500 border border-secondary/5 hover:border-primary/30 flex flex-col h-full"
                        >
                            <div className="aspect-square w-full overflow-hidden bg-stone-100 mb-6 relative p-4">
                                <Image
                                    alt={product.name}
                                    className="object-contain object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                                    src={product.image}
                                    fill
                                />
                                <div className={`absolute top-0 left-0 text-white text-[9px] font-bold px-3 py-1.5 uppercase font-display tracking-widest shadow-lg ${product.type === 'Sativa' ? 'bg-primary' : product.type === 'Indica' ? 'bg-secondary' : 'bg-stone-500'
                                    }`}>
                                    {product.type}
                                </div>
                            </div>
                            <div className="flex-grow">
                                <span className="text-[10px] font-mono uppercase tracking-tighter text-stone-400 mb-2 block">{product.brand}</span>
                                <h3 className="font-display font-bold text-2xl text-secondary leading-tight uppercase group-hover:text-primary transition-colors">{product.name}</h3>
                                <p className="text-xs text-stone-500 font-body mt-2 flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-primary/40"></span>
                                    {product.format} • {product.weight}
                                </p>
                            </div>
                            <div className="mt-8 pt-4 border-t border-secondary/5 flex justify-between items-center">
                                <span className="font-display font-bold text-xl text-secondary">${product.price.toFixed(2)}</span>
                                <div className="h-10 w-10 rounded-full border border-secondary/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all">
                                    <span className="material-icons text-xl">add_shopping_cart</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FreshProvisions;
