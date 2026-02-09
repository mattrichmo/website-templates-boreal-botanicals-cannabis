export interface Product {
    id: string;
    name: string;
    brand: string;
    category: string;
    type: 'Indica' | 'Sativa' | 'Hybrid';
    format: string;
    weight: string;
    price: number;
    thc: string;
    cbd: string;
    description: string;
    image: string;
    terpenes: string[];
    sku: string;
    lineage?: string;
    harvestDate?: string;
}

export interface ContentBlock {
    type: 'paragraph' | 'subheader' | 'quote' | 'image' | 'imageGrid' | 'list';
    text?: string;
    src?: string;
    alt?: string;
    items?: string[];
    images?: string[];
    isLead?: boolean;
}

export interface RelatedProduct {
    name: string;
    maker: string;
    image: string;
    category: string;
    title?: string; // Mismatched prop in some usages, adding optional
}

export interface BlogPost {
    id: string;
    slug: string;
    category: string;
    title: string;
    subtitle: string;
    readTime: string;
    date: string;
    author: string;
    heroImage: string;
    size: 'tall' | 'square' | 'wide';
    excerpt: string;
    content: ContentBlock[];
    relatedProduct: RelatedProduct;
}

export interface AppImage {
    id: string;
    url: string;
    alt: string;
}
