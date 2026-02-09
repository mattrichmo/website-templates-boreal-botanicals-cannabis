"use client";

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { Product } from '../../../types';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useCart } from '@/context/CartContext';

interface ProductSpecsProps {
    product: Product;
}

const ProductSpecs: React.FC<ProductSpecsProps> = ({ product }) => {
    const container = useRef(null);
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    useGSAP(() => {
        gsap.from(container.current, {
            x: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            delay: 0.2
        });

        gsap.from(".spec-item", {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            delay: 0.5,
            ease: "power2.out"
        });
    }, { scope: container });

    return (
        <div ref={container} className="w-full lg:w-1/2 bg-white relative overflow-y-auto custom-scrollbar aged-paper">
            <div className="relative z-10 p-8 lg:p-16 max-w-2xl mx-auto min-h-full flex flex-col">
                <nav className="spec-item flex items-center text-sm font-mono text-secondary/60 mb-8 uppercase tracking-wide">
                    <Link className="hover:text-primary" href="/shop">Cache</Link>
                    <span className="mx-2">/</span>
                    <span className="text-primary font-bold">Log {product.id.padStart(3, '0')}</span>
                </nav>

                <div className="spec-item border-b-2 border-secondary/20 pb-6 mb-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="font-mono text-xs text-secondary uppercase tracking-widest mb-2 block">{product.type} • {product.brand}</span>
                            <h1 className="font-display font-bold text-5xl lg:text-6xl text-secondary uppercase leading-[0.9] tracking-tighter">
                                {product.name}
                            </h1>
                        </div>
                        <div className="border-4 border-double border-primary px-3 py-1 text-primary rotate-[-2deg] hidden sm:block">
                            <span className="font-display font-bold text-xl uppercase tracking-widest">Verified</span>
                        </div>
                    </div>
                </div>

                <div className="spec-item mb-10">
                    <h3 className="font-display font-bold text-xl uppercase text-primary mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined">menu_book</span> Field Notes
                    </h3>
                    <div className="font-body text-lg text-secondary/90 leading-relaxed">
                        <p>{product.description}</p>
                    </div>
                </div>

                <div className="spec-item mb-12 bg-stone-100/50 p-6 border border-secondary/10 shadow-inner rounded-sm relative">
                    <h3 className="font-display font-bold text-xl uppercase text-secondary mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined">science</span> Technical Specs
                    </h3>
                    <table className="w-full text-left text-sm sm:text-base text-secondary/80">
                        <tbody>
                            {Object.entries({
                                'Format': product.format + ` (${product.weight})`,
                                'Lineage': product.lineage || 'Proprietary',
                                'THC Content': product.thc,
                                'CBD Content': product.cbd,
                                'Terpenes': product.terpenes.join(', '),
                                'Harvest Date': product.harvestDate || 'Varies'
                            }).map(([label, value]) => (
                                <tr key={label} className="border-b border-dashed border-stone-300">
                                    <th className="py-2 font-bold uppercase w-1/3">{label}</th>
                                    <td className="py-2 font-mono">{value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="spec-item mt-auto bg-secondary text-white p-8 relative overflow-hidden shadow-xl">
                    <div className="relative z-10">
                        <div className="flex items-start gap-4 mb-6">
                            <span className="material-symbols-outlined text-primary text-4xl">shopping_cart</span>
                            <div>
                                <h3 className="font-display font-bold text-2xl uppercase tracking-wide">Acquire Provision</h3>
                                <p className="font-mono text-sm text-gray-300 mt-1 uppercase">Price: ${product.price.toFixed(2)}</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-6 items-center">
                            <div className="flex items-center bg-white/10 rounded border border-white/20">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="px-4 py-3 hover:bg-white/10 transition-colors text-xl font-bold"
                                >
                                    -
                                </button>
                                <span className="px-4 py-3 font-mono font-bold min-w-[3rem] text-center border-x border-white/20">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="px-4 py-3 hover:bg-white/10 transition-colors text-xl font-bold"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className="flex-1 w-full sm:w-auto text-center px-6 py-4 bg-primary text-white font-display font-bold uppercase tracking-widest hover:bg-orange-600 transition-colors shadow-lg flex items-center justify-center gap-3 group"
                            >
                                <span>Add to Cart</span>
                                <span className="material-icons text-white group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>
                        <p className="mt-4 text-xs text-gray-400 text-center sm:text-left">
                            *By adding to pack, you confirm you are of legal age.
                        </p>
                    </div>
                </div>

                <div className="spec-item mt-8 pt-8 border-t border-secondary/10 flex justify-between items-center text-xs font-mono text-secondary/50">
                    <span>SKU: {product.sku}</span>
                    <span>Boreal Botanicals Archives</span>
                </div>
            </div>
        </div>
    );
};

export default ProductSpecs;
