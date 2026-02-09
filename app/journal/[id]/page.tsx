"use client";

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { BlogPost } from '@/types';
import PostContent from '@/components/Pages/Journal/PostContent';
import PostSidebar from '@/components/Pages/Journal/PostSidebar';

export default function JournalPost({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);

    const [post, setPost] = useState<BlogPost | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/data/blog.json')
            .then(res => res.json())
            .then(data => {
                const found = data.find((p: BlogPost) => p.id === id);
                setPost(found || null);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to load post:', err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="py-40 text-center font-display uppercase tracking-widest text-secondary/40">Opening Logs...</div>;
    if (!post) return (
        <div className="py-40 text-center">
            <h2 className="font-display font-bold text-3xl uppercase mb-6">Log Entry Not Found</h2>
            <Link href="/journal" className="bg-primary text-white px-8 py-3 font-display uppercase font-bold tracking-widest">Return to Journal</Link>
        </div>
    );

    return (
        <main className="relative">
            <div className="absolute inset-0 bg-paper-pattern opacity-60 mix-blend-multiply pointer-events-none fixed h-full w-full"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
                    <PostContent post={post} />
                    <PostSidebar />
                </div>
            </div>
        </main>
    );
}
