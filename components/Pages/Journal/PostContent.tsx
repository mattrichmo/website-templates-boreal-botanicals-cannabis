"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { BlogPost } from '@/types';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

interface PostContentProps {
    post: BlogPost;
}

const PostContent: React.FC<PostContentProps> = ({ post }) => {
    const container = useRef(null);

    useGSAP(() => {
        gsap.from(container.current, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            delay: 0.2
        });
    }, { scope: container });

    return (
        <article ref={container} className="lg:w-2/3">
            <header className="mb-12 border-b-2 border-secondary/10 pb-12">
                <div className="flex items-center gap-3 mb-6 text-sm font-display font-bold uppercase tracking-widest text-primary">
                    <span>{post.category}</span>
                    <span className="w-1 h-1 bg-secondary rounded-full"></span>
                    <span>{post.date}</span>
                    <span className="w-1 h-1 bg-secondary rounded-full"></span>
                    <span>{post.readTime}</span>
                </div>
                <h1 className="font-stencil text-5xl sm:text-7xl text-secondary dark:text-white leading-[0.9] mb-4 tracking-tighter uppercase">
                    {post.title}
                </h1>
                <h2 className="font-body italic text-2xl text-gray-500 mb-8 border-l-4 border-primary pl-6">
                    {post.subtitle}
                </h2>
                <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded shadow-lg aged-paper p-1 border-2 border-secondary/5 relative min-h-[400px]">
                    <Image
                        src={post.heroImage}
                        alt={post.title}
                        fill
                        className="object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000"
                    />
                </div>
            </header>

            <div className="prose prose-lg prose-stone max-w-none font-body space-y-10">
                {post.content.map((block, idx) => {
                    switch (block.type) {
                        case 'paragraph':
                            return (
                                <p key={idx} className={block.isLead ? "text-2xl text-secondary font-light leading-relaxed first-letter:text-7xl first-letter:font-stencil first-letter:text-primary first-letter:mr-3 first-letter:float-left first-letter:mt-[-5px]" : "text-lg text-secondary/80 leading-relaxed"}>
                                    {block.text}
                                </p>
                            );
                        case 'subheader':
                            return (
                                <h3 key={idx} className="font-display font-bold text-3xl uppercase tracking-tight text-secondary pt-4 border-t border-secondary/10">
                                    {block.text}
                                </h3>
                            );
                        case 'quote':
                            return (
                                <blockquote key={idx} className="relative py-12 px-8 border-y-2 border-secondary/10 bg-parchment/30">
                                    <span className="material-icons absolute top-4 left-4 text-primary opacity-20 text-6xl">format_quote</span>
                                    <p className="text-3xl font-display font-bold text-secondary uppercase leading-none tracking-tighter text-center">
                                        {block.text}
                                    </p>
                                </blockquote>
                            );
                        case 'image':
                            return (
                                <figure key={idx} className="my-10 aged-paper p-3 shadow-md border border-secondary/5 rotate-1 relative">
                                    <div className="relative h-[25rem] w-full">
                                        <Image
                                            src={block.src || ''}
                                            alt={block.alt || ''}
                                            fill
                                            className="rounded-sm grayscale contrast-125 object-cover"
                                        />
                                    </div>
                                    {block.alt && <figcaption className="mt-3 text-center text-xs font-mono uppercase tracking-widest text-gray-400">Specimen Plate: {block.alt}</figcaption>}
                                </figure>
                            );
                        case 'imageGrid':
                            return (
                                <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-12">
                                    {block.images?.map((img, i) => (
                                        <div key={i} className={`aged-paper p-2 shadow-sm border border-secondary/5 relative h-64 ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}>
                                            <Image
                                                src={img}
                                                alt="Detail"
                                                fill
                                                className="rounded-sm grayscale hover:grayscale-0 transition-all object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            );
                        case 'list':
                            return (
                                <ul key={idx} className="space-y-4 my-8 list-none p-0">
                                    {block.items?.map((item, i) => (
                                        <li key={i} className="flex items-start gap-4 text-lg text-secondary/80 leading-tight">
                                            <span className="material-icons text-primary mt-1">arrow_right</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            );
                        default:
                            return null;
                    }
                })}
            </div>

            <div className="mt-20 pt-10 border-t-2 border-secondary/10 flex flex-col sm:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-6">
                    <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center text-white font-stencil text-2xl shadow-lg ring-4 ring-primary/20">BB</div>
                    <div>
                        <p className="font-display font-bold uppercase text-sm text-gray-400 tracking-widest">Field Investigator</p>
                        <p className="font-body font-bold text-xl text-secondary">{post.author}</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button className="px-6 py-3 border-2 border-secondary/20 hover:border-secondary transition-all uppercase font-display text-sm font-bold tracking-widest">Transmit Entry</button>
                    <button className="px-6 py-3 bg-primary text-white hover:bg-orange-700 transition-all shadow-lg uppercase font-display text-sm font-bold tracking-widest">Next Archive</button>
                </div>
            </div>

            <div className="mt-16 bg-white p-8 border-4 border-double border-secondary/10 shadow-inner">
                <h4 className="font-display font-bold text-xl uppercase text-primary mb-6">Subject Recommendation</h4>
                <div className="flex items-center gap-6">
                    <div className="relative w-24 h-24 border border-secondary/10 rounded overflow-hidden">
                        <Image
                            src={post.relatedProduct.image}
                            alt={post.relatedProduct.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold uppercase text-gray-400 tracking-[0.2em]">{post.relatedProduct.category} • {post.relatedProduct.maker}</p>
                        <h5 className="font-display font-bold text-2xl uppercase text-secondary">{post.relatedProduct.name}</h5>
                        <button className="mt-3 inline-flex items-center text-xs font-bold uppercase text-primary border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-all">Inspect Provisions</button>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default PostContent;
