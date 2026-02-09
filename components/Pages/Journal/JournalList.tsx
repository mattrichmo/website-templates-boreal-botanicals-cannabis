"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BlogPost } from '@/types';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const JournalList = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const container = useRef(null);

    useEffect(() => {
        fetch('/data/blog.json')
            .then(res => res.json())
            .then(data => {
                setPosts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to load blog posts:', err);
                setLoading(false);
            });
    }, []);

    useGSAP(() => {
        if (!loading && posts.length > 0) {
            gsap.from(".journal-card", {
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out"
            });
        }
    }, { scope: container, dependencies: [loading, posts] });

    if (loading) return <div className="py-20 text-center font-display uppercase tracking-widest text-secondary/40">Loading Archives...</div>;

    return (
        <section ref={container} className="py-20 bg-background-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[300px]">
                    {posts.map((post) => {
                        const sizeClasses: Record<string, string> = {
                            tall: 'lg:row-span-2',
                            square: '',
                            wide: 'lg:col-span-2'
                        };

                        return (
                            <Link
                                key={post.id}
                                href={`/journal/${post.id}`}
                                className={`journal-card group relative bg-white border border-secondary/10 hover:border-primary transition-[border-color,box-shadow] duration-300 overflow-hidden flex flex-col shadow-sm hover:shadow-xl ${sizeClasses[post.size] || ''}`}
                            >
                                <div className="absolute inset-0 z-0">
                                    <Image
                                        alt={post.title}
                                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                        src={post.heroImage}
                                        fill
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                </div>

                                <div className="relative z-10 mt-auto p-8 text-white">
                                    <div className="flex items-center gap-2 mb-3 text-[10px] font-display font-bold uppercase tracking-widest text-primary">
                                        <span>{post.category}</span>
                                        <span className="w-1 h-1 bg-white rounded-full"></span>
                                        <span>{post.readTime}</span>
                                    </div>
                                    <h3 className="font-display font-bold text-3xl uppercase leading-none mb-3 group-hover:text-primary transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="font-body text-sm text-gray-300 line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                        {post.excerpt}
                                    </p>
                                    <span className="font-display font-bold uppercase tracking-widest text-xs border-b-2 border-primary pb-1">Open Entry</span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default JournalList;
