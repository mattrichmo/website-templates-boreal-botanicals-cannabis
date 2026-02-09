"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { Product } from '../../../types';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface ProductViewProps {
    product: Product;
}

const ProductView: React.FC<ProductViewProps> = ({ product }) => {
    const container = useRef(null);
    const image = useRef<HTMLImageElement>(null);
    const compass = useRef(null);

    useGSAP(() => {
        gsap.from(image.current, {
            scale: 1.1,
            opacity: 0,
            duration: 1.5,
            ease: "power2.out"
        });

        gsap.from(compass.current, {
            scale: 0,
            rotation: -180,
            opacity: 0,
            duration: 1.2,
            delay: 0.5,
            ease: "back.out(1.7)"
        });
    }, { scope: container });

    return (
        <div ref={container} className="w-full lg:w-1/2 relative bg-surface-dark h-[50vh] lg:h-auto overflow-hidden group">
            <Image
                ref={image}
                alt={`${product.name} macro photography`}
                className="transition-transform duration-[20s] ease-linear group-hover:scale-110 object-cover"
                src={product.image}
                fill
            />
            <div ref={compass} className="absolute bottom-8 left-8 p-4 bg-black/40 backdrop-blur-md border border-white/20 rounded-full w-24 h-24 flex items-center justify-center shadow-2xl">
                <span className="material-symbols-outlined text-white text-5xl opacity-80 rotate-45">explore</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-black/60 lg:to-transparent"></div>
            <div className="absolute top-6 left-6 inline-block">
                <div className="bg-primary text-white font-display font-bold uppercase text-xs tracking-[0.2em] px-3 py-1 shadow-md">
                    Provision #{product.id.padStart(3, '0')}
                </div>
            </div>
        </div>
    );
};

export default ProductView;
