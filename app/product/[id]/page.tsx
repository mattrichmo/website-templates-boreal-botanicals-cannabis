"use client";

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { mapShopifyProduct, ShopifyProduct } from '@/utils/shopifyMapping';
import ProductView from '@/components/Pages/ProductDetail/ProductView';
import ProductSpecs from '@/components/Pages/ProductDetail/ProductSpecs';

// Client component but using Next.js 15+ params unwrapping pattern if passing via props,
// OR using useParams from next/navigation.
// Since this is a page, it receives params as a prop.
// However, to keep it simple and consistent with "use client", let's use the props pattern.

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use()
    const { id } = use(params);

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/data/products.json')
            .then(res => res.json())
            .then(data => {
                const rawProducts: ShopifyProduct[] = Array.isArray(data) ? data : data.products || [];
                // Map all first to get normalized structure including string IDs
                const mappedProducts = rawProducts.map(mapShopifyProduct);
                const found = mappedProducts.find((p: Product) => p.id === id);
                setProduct(found || null);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to load product:', err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="py-40 text-center font-display uppercase tracking-widest text-secondary/40">Fetching Specimen Data...</div>;
    if (!product) return (
        <div className="py-40 text-center bg-background-light">
            <h2 className="font-display font-bold text-3xl uppercase mb-6">Specimen Not Found</h2>
            <Link href="/shop" className="bg-primary text-white px-8 py-3 font-display uppercase font-bold tracking-widest">Return to Cache</Link>
        </div>
    );

    return (
        <main className="flex-grow flex flex-col lg:flex-row h-full lg:h-[calc(100vh-6rem)] overflow-hidden">
            <ProductView product={product} />
            <ProductSpecs product={product} />
        </main>
    );
}
