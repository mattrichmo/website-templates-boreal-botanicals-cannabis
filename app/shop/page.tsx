"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { mapShopifyProduct, ShopifyProduct } from '@/utils/shopifyMapping';
import ShopHero from '@/components/Pages/Shop/ShopHero';
import ShopFilters from '@/components/Pages/Shop/ShopFilters';

export default function Shop() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

    useEffect(() => {
        fetch('/data/products.json')
            .then(res => res.json())
            .then(data => {
                const rawProducts: ShopifyProduct[] = Array.isArray(data) ? data : data.products || [];
                const mappedProducts = rawProducts.map(mapShopifyProduct);
                setProducts(mappedProducts);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to load products:', err);
                setLoading(false);
            });
    }, []);

    const handleFilterChange = (type: 'category' | 'type', value: string) => {
        if (type === 'category') {
            setSelectedCategories(prev =>
                prev.includes(value) ? prev.filter(c => c !== value) : [...prev, value]
            );
        } else {
            setSelectedTypes(prev =>
                prev.includes(value) ? prev.filter(t => t !== value) : [...prev, value]
            );
        }
    };

    const resetFilters = () => {
        setSelectedCategories([]);
        setSelectedTypes([]);
    };

    const filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.some(cat => product.category.includes(cat));
        const typeMatch = selectedTypes.length === 0 || selectedTypes.includes(product.type);
        return categoryMatch && typeMatch;
    });

    return (
        <main className="flex-grow flex flex-col">
            <ShopHero />
            <div className="flex-grow bg-background-light py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <ShopFilters
                            selectedCategories={selectedCategories}
                            selectedTypes={selectedTypes}
                            onFilterChange={handleFilterChange}
                            onReset={resetFilters}
                        />

                        <div className="flex-grow">
                            <div className="mb-6 flex justify-between items-center bg-white p-4 shadow-sm border-l-4 border-primary">
                                <span className="font-body text-gray-500">Showing <strong>{filteredProducts.length}</strong> provisions</span>
                                <div className="flex items-center gap-2">
                                    <label className="text-sm uppercase font-display font-bold text-gray-500" htmlFor="sort">Sort By:</label>
                                    <select className="form-select border-gray-300 text-sm focus:border-primary focus:ring-primary rounded-none py-1 pl-2 pr-8 bg-transparent font-body text-secondary cursor-pointer" id="sort">
                                        <option>Newest Arrivals</option>
                                        <option>Name: A-Z</option>
                                        <option>High THC</option>
                                    </select>
                                </div>
                            </div>

                            {loading ? (
                                <div className="py-20 text-center font-display uppercase tracking-widest text-secondary/40">Unlocking Cache...</div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {filteredProducts.length > 0 ? (
                                        filteredProducts.map((product) => (
                                            <Link
                                                key={product.id}
                                                href={`/product/${product.id}`}
                                                className="group bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 flex flex-col h-full overflow-hidden"
                                            >
                                                <div className="aspect-w-4 aspect-h-3 w-full overflow-hidden bg-white relative h-64 p-4">
                                                    {/* Using img tag for now to avoid dealing with next/image domains config for external URLs if any */}
                                                    <Image
                                                        alt={product.name}
                                                        className="object-contain object-center group-hover:scale-105 transition-transform duration-500"
                                                        src={product.image}
                                                        fill
                                                    />
                                                    <div className={`absolute top-0 left-0 text-white text-[10px] font-bold px-3 py-1 uppercase font-display tracking-widest ${product.type === 'Sativa' ? 'bg-primary' : product.type === 'Indica' ? 'bg-secondary' : 'bg-gray-500'
                                                        }`}>
                                                        {product.type}
                                                    </div>
                                                </div>
                                                <div className="p-5 flex flex-col flex-grow">
                                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{product.brand} • {product.category}</span>
                                                    <h3 className="font-display font-bold text-2xl text-secondary uppercase leading-tight mb-2">{product.name}</h3>
                                                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4 font-body italic">
                                                        <span className="material-symbols-outlined text-base">science</span> {product.thc} THC • {product.format}
                                                    </div>
                                                    <div className="mt-auto">
                                                        <button className="w-full flex items-center justify-center gap-2 bg-secondary text-white py-3 px-4 font-display font-bold uppercase tracking-widest text-xs hover:bg-primary transition-colors group-hover:shadow-md">
                                                            View Details
                                                            <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))
                                    ) : (
                                        <div className="col-span-full py-20 text-center">
                                            <span className="material-symbols-outlined text-4xl text-gray-300 mb-2">search_off</span>
                                            <p className="font-display uppercase tracking-widest text-gray-400">No provisions found matching these filters.</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="mt-12 flex justify-center">
                                <nav aria-label="Pagination" className="flex items-center gap-2">
                                    <button className="p-2 border border-secondary text-secondary hover:bg-secondary hover:text-white transition-colors disabled:opacity-50">
                                        <span className="material-symbols-outlined">chevron_left</span>
                                    </button>
                                    <button className="w-10 h-10 flex items-center justify-center bg-primary text-white font-display font-bold border border-primary">1</button>
                                    <button className="p-2 border border-secondary text-secondary hover:bg-secondary hover:text-white transition-colors">
                                        <span className="material-symbols-outlined">chevron_right</span>
                                    </button>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
