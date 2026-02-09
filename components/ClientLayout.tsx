"use client";

import React, { useState, useEffect } from 'react';
import Header from './Common/Header';
import Footer from './Common/Footer';
import AgeGate from './Common/AgeGate';

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isVerified, setIsVerified] = useState<boolean | null>(null);

    useEffect(() => {
        const verified = localStorage.getItem('boreal_verified') === 'true';
        const timeoutId = setTimeout(() => {
            setIsVerified(verified);
        }, 0);
        return () => clearTimeout(timeoutId);
    }, []);

    const handleVerify = () => {
        setIsVerified(true);
        localStorage.setItem('boreal_verified', 'true');
    };

    if (isVerified === null) return null;

    return (
        <div className="min-h-screen bg-background-light relative flex flex-col">
            {!isVerified ? (
                <AgeGate onVerify={handleVerify} />
            ) : (
                <>
                    <Header />
                    <main className="flex-grow">
                        {children}
                    </main>
                    <Footer />
                </>
            )}
        </div>
    );
}
