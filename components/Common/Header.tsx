"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';

const Header = () => {
    const pathname = usePathname();
    const { cartCount } = useCart();
    const isActive = (path: string) => pathname === path || (path !== '/' && pathname?.startsWith(path));

    return (
        <nav className="sticky top-0 z-[50] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-secondary/20 dark:border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24">
                    <div className="flex-shrink-0 flex items-center gap-4">
                        <Link href="/" className="flex items-center gap-4 group">
                            <div className="flex flex-col">
                                <span className="font-display font-bold text-2xl tracking-tighter uppercase text-secondary dark:text-white leading-none">Boreal</span>
                                <span className="font-display font-semibold text-lg tracking-widest uppercase text-primary leading-none mt-0.5">Botanicals</span>
                            </div>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/categories" className={`font-display text-lg uppercase font-bold tracking-wide hover:text-primary transition-colors ${isActive('/categories') || isActive('/shop') ? 'text-primary' : 'text-secondary dark:text-gray-300'}`}>Shop</Link>
                        <Link href="/journal" className={`font-display text-lg uppercase font-bold tracking-wide hover:text-primary transition-colors ${isActive('/journal') ? 'text-primary' : 'text-secondary dark:text-gray-300'}`}>Journal</Link>
                        <Link href="/about" className={`font-display text-lg uppercase font-bold tracking-wide hover:text-primary transition-colors ${isActive('/about') ? 'text-primary' : 'text-secondary dark:text-gray-300'}`}>Story</Link>
                        <Link href="/contact" className={`font-display text-lg uppercase font-bold tracking-wide hover:text-primary transition-colors ${isActive('/contact') ? 'text-primary' : 'text-secondary dark:text-gray-300'}`}>Contact</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href="/radio" className={`group p-2 rounded hover:bg-stone-200 dark:hover:bg-white/10 transition-all ${isActive('/radio') ? 'text-primary' : 'text-secondary dark:text-white'}`}>
                            <span className="material-icons text-2xl">sensors</span>
                        </Link>

                        <Link href="/cart" className={`group p-2 rounded hover:bg-stone-200 dark:hover:bg-white/10 transition-all relative ${isActive('/cart') ? 'text-primary' : 'text-secondary dark:text-white'}`}>
                            <span className="material-icons text-2xl">shopping_bag</span>
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        <div className="w-12 opacity-100 transition-opacity flex-shrink-0">
                            <Image
                                alt="Ontario Authorized Retailer Seal"
                                className="w-full h-auto dark:invert"
                                src="/images/agco-retail-seal.png"
                                width={48}
                                height={48}
                            />
                        </div>

                        <div className="md:hidden flex items-center">
                            <button className="text-secondary dark:text-white hover:text-primary">
                                <span className="material-symbols-outlined text-3xl">menu</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;
