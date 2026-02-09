"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
                <span className="material-icons text-6xl text-primary/40 mb-4">shopping_cart_off</span>
                <h1 className="font-display font-bold text-4xl uppercase mb-4">Your Cart is Empty</h1>
                <p className="font-body text-lg text-gray-500 mb-8 max-w-md">
                    Looks like you haven&apos;t added any provisions to your pack yet.
                </p>
                <Link
                    href="/shop"
                    className="bg-primary hover:bg-primary-dark text-white font-display font-bold uppercase tracking-widest text-sm px-8 py-4 transition-colors"
                >
                    Browse Provisions
                </Link>
            </div>
        );
    }

    return (
        <section className="py-20 bg-background-light min-h-[80vh]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="font-display font-bold text-5xl uppercase tracking-tighter mb-12">Your Pack</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-8">
                        {cart.map((item) => (
                            <div key={item.id} className="bg-white border border-secondary/10 p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center relative group">
                                <div className="w-24 h-24 bg-stone-100 flex-shrink-0 relative">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover mix-blend-multiply"
                                    />
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="font-display font-bold text-xs uppercase tracking-widest text-primary mb-1">{item.brand}</p>
                                            <h3 className="font-display font-bold text-xl uppercase leading-none">{item.name}</h3>
                                        </div>
                                        <p className="font-body font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>

                                    <div className="text-sm text-gray-500 mb-4">
                                        {item.type} • {item.format} • {item.weight}
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="flex items-center border border-secondary/20">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="px-3 py-1 hover:bg-stone-100 transition-colors text-lg"
                                            >
                                                -
                                            </button>
                                            <span className="px-3 py-1 font-body font-bold min-w-[3rem] text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="px-3 py-1 hover:bg-stone-100 transition-colors text-lg"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-xs font-display font-bold uppercase tracking-widest text-red-500 hover:text-red-700 transition-colors border-b border-red-500/30 hover:border-red-700"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={clearCart}
                            className="text-sm font-display font-bold uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors"
                        >
                            Clear Cart
                        </button>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-secondary text-white p-8 sticky top-32">
                            <h2 className="font-display font-bold text-2xl uppercase mb-6 pb-4 border-b border-white/20">Order Summary</h2>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-300 font-body">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-300 font-body">
                                    <span>Shipping</span>
                                    <span>Calculated at checkout</span>
                                </div>
                                <div className="flex justify-between text-gray-300 font-body">
                                    <span>Taxes</span>
                                    <span>Calculated at checkout</span>
                                </div>
                                <div className="pt-4 border-t border-white/20 flex justify-between font-display font-bold text-xl">
                                    <span>Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <Link
                                href="/checkout"
                                className="block w-full text-center bg-primary hover:bg-white hover:text-secondary text-white font-display font-bold uppercase tracking-widest text-sm py-4 transition-all"
                            >
                                Proceed to Checkout
                            </Link>

                            <p className="mt-4 text-xs text-gray-500 text-center leading-relaxed">
                                Prices are in CAD. By proceeding, you agree to our terms of service and age verification policy.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CartPage;
