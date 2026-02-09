"use client";

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

const CheckoutPage = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [orderNumber, setOrderNumber] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate processing delay
        setTimeout(() => {
            const randomOrder = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
            setOrderNumber(randomOrder);
            setIsSuccess(true);
            setIsProcessing(false);
            clearCart();
        }, 2000);
    };

    if (isSuccess) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center p-8 text-center bg-background-light">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-5xl text-green-600">check_circle</span>
                </div>
                <h1 className="font-display font-bold text-4xl uppercase mb-2">Order Confirmed!</h1>
                <p className="font-mono text-lg text-primary mb-6">Order #{orderNumber}</p>
                <p className="font-body text-gray-500 mb-8 max-w-md">
                    Thank you for your provision request. A confirmation email has been sent to your receiver. Your supplies are being prepared for dispatch.
                </p>
                <Link
                    href="/shop"
                    className="bg-secondary text-white font-display font-bold uppercase tracking-widest text-sm px-8 py-4 hover:bg-secondary-dark transition-colors"
                >
                    Return to Outpost
                </Link>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-background-light">
                <span className="material-icons text-6xl text-gray-300 mb-4">remove_shopping_cart</span>
                <h1 className="font-display font-bold text-3xl uppercase mb-4">Cart is Empty</h1>
                <p className="font-body text-gray-500 mb-8">
                    Your pack is empty. Secure some provisions before checking out.
                </p>
                <Link
                    href="/shop"
                    className="bg-primary text-white font-display font-bold uppercase tracking-widest text-sm px-8 py-4 hover:bg-primary-dark transition-colors"
                >
                    Browse Shop
                </Link>
            </div>
        );
    }

    return (
        <section className="py-20 bg-background-light min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h1 className="font-display font-bold text-4xl uppercase tracking-tighter mb-4">Secure Checkout</h1>
                    <div className="flex items-center justify-center gap-2 text-sm font-mono text-gray-500">
                        <span className="material-symbols-outlined text-base">lock</span>
                        Encrypted Dispatch Channel
                    </div>
                </div>

                <div className="bg-white border border-secondary/10 shadow-xl overflow-hidden flex flex-col md:flex-row">
                    {/* Order Summary Sidebar */}
                    <div className="md:w-1/3 bg-stone-50 p-8 border-r border-secondary/10 order-2 md:order-1">
                        <h2 className="font-display font-bold text-xl uppercase mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined">inventory_2</span> Order Summary
                        </h2>

                        <div className="space-y-4 mb-8 custom-scrollbar max-h-[400px] overflow-y-auto pr-2">
                            {cart.map((item) => (
                                <div key={item.id} className="flex gap-4">
                                    <div className="w-16 h-16 bg-white border border-secondary/10 flex-shrink-0 relative">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            className="object-cover mix-blend-multiply"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-display font-bold text-sm uppercase truncate">{item.name}</h4>
                                        <p className="text-xs text-gray-500 font-mono mb-1">Qty: {item.quantity}</p>
                                        <p className="font-bold text-sm text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3 pt-6 border-t border-secondary/10">
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Subtotal</span>
                                <span>${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Taxes (13%)</span>
                                <span>${(cartTotal * 0.13).toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between font-display font-bold text-lg pt-3 border-t border-secondary/20">
                                <span>Total</span>
                                <span>${(cartTotal * 1.13).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Checkout Form */}
                    <div className="md:w-2/3 p-8 md:p-12 order-1 md:order-2">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <h3 className="font-display font-bold text-lg uppercase mb-4 text-primary">Contact Information</h3>
                                <div className="space-y-4">
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        required
                                        className="w-full bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <h3 className="font-display font-bold text-lg uppercase mb-4 text-primary mt-8">Shipping Details</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        required
                                        className="col-span-1 bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        required
                                        className="col-span-1 bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Address"
                                        required
                                        className="col-span-2 bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                    />
                                    <input
                                        type="text"
                                        placeholder="City"
                                        required
                                        className="col-span-1 bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Postal Code"
                                        required
                                        className="col-span-1 bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <h3 className="font-display font-bold text-lg uppercase mb-4 text-primary mt-8">Payment</h3>
                                <div className="p-4 bg-stone-50 border border-stone-200 rounded text-sm text-gray-500 font-mono mb-4 text-center">
                                    <span className="material-symbols-outlined block text-3xl mb-2 mx-auto">credit_card</span>
                                    Payment Gateway Simulation Mode. No real transaction will occur.
                                </div>
                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Card Number"
                                        required
                                        className="w-full bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            placeholder="MM / YY"
                                            required
                                            className="bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                        />
                                        <input
                                            type="text"
                                            placeholder="CVC"
                                            required
                                            className="bg-stone-50 border border-stone-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isProcessing}
                                className={`w-full bg-primary text-white font-display font-bold uppercase tracking-widest text-sm py-5 mt-8 hover:bg-primary-dark transition-all shadow-lg flex items-center justify-center gap-2 ${isProcessing ? 'opacity-70 cursor-wait' : ''}`}
                            >
                                {isProcessing ? (
                                    <>
                                        <span className="material-symbols-outlined animate-spin">refresh</span>
                                        Processing Dispatch...
                                    </>
                                ) : (
                                    <>
                                        Confirm & Dispatch Order
                                        <span className="material-symbols-outlined">send</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CheckoutPage;
