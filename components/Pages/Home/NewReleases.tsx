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

const NewReleases = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const container = useRef(null);

    useEffect(() => {
        fetch('/data/products.json')
            .then(res => res.json())
            .then(data => {
                const rawProducts: ShopifyProduct[] = data.products || [];
                // Get 3 specific products (indices 4-7) for "New Releases"
                const mappedProducts = rawProducts.slice(4, 7).map(mapShopifyProduct);
                setProducts(mappedProducts);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to load products:', err);
                setLoading(false);
            });
    }, []);

    // Helper to strip HTML tags for clean card description
    const stripHtml = (html: string) => {
        return html.replace(/<[^>]*>?/gm, '');
    };

    useGSAP(() => {
        if (!loading && products.length > 0) {
            const items = gsap.utils.toArray(".release-card");

            gsap.set(items, { autoAlpha: 0, x: 50 });

            gsap.to(items, {
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 75%",
                    once: true
                },
                autoAlpha: 1,
                x: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out"
            });
        }
    }, { scope: container, dependencies: [loading, products] });

    if (loading) return null;

    return (
        <section ref={container} className="py-24 bg-white border-b border-secondary/10 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="font-mono text-primary text-xs uppercase tracking-[0.3em] font-bold">Priority Status</span>
                    <h2 className="font-display font-bold text-5xl sm:text-6xl uppercase text-secondary mt-2 tracking-tighter">Just Stocked</h2>
                    <div className="w-12 h-1 bg-primary mx-auto mt-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            className="release-card group flex flex-col"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden bg-stone-50 border border-secondary/5 p-8 mb-6">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    className="object-contain group-hover:scale-110 transition-transform duration-1000"
                                    fill
                                />
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="bg-white/90 backdrop-blur-sm text-secondary font-display font-bold text-xs uppercase tracking-widest py-3 text-center">
                                        Scan Specifications
                                    </div>
                                </div>
                                <div className="absolute top-4 left-4">
                                    <span className="bg-secondary text-primary font-mono text-[10px] px-2 py-1 uppercase font-bold tracking-widest shadow-lg border border-primary/20">
                                        RESTOCKED
                                    </span>
                                </div>
                            </div>
                            <div className="text-center px-4">
                                <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest mb-2 block">{product.type}</span>
                                <h3 className="font-display font-bold text-2xl text-secondary uppercase leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
                                <p className="font-body text-sm text-gray-500 mt-2 mb-4 italic line-clamp-2 leading-relaxed">
                                    {stripHtml(product.description)}
                                </p>
                                <div className="font-display font-bold text-lg text-primary">${product.price.toFixed(2)}</div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link href="/shop" className="inline-flex items-center gap-2 bg-secondary text-white font-display font-bold uppercase tracking-widest text-sm px-10 py-5 hover:bg-primary transition-all shadow-xl group">
                        Enter The Vault
                        <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">bolt</span>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default NewReleases;
