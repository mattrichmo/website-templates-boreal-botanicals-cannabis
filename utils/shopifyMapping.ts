import { Product } from '../types';

export interface ShopifyProduct {
    id: number;
    title: string;
    body_html: string;
    vendor: string;
    product_type: string;
    created_at: string;
    handle: string;
    updated_at: string;
    published_at: string;
    template_suffix: string | null;
    tags: string[];
    status: string;
    admin_graphql_api_id: string;
    variants: ShopifyVariant[];
    options: ShopifyOption[];
    images: ShopifyImage[];
    image: ShopifyImage | null;
}

export interface ShopifyVariant {
    id: number;
    product_id: number;
    title: string;
    price: string;
    sku: string;
    position: number;
    inventory_policy: string;
    compare_at_price: string | null;
    fulfillment_service: string;
    inventory_management: string | null;
    option1: string;
    option2: string | null;
    option3: string | null;
    created_at: string;
    updated_at: string;
    taxable: boolean;
    barcode: string | null;
    grams: number;
    image_id: number | null;
    weight: number;
    weight_unit: string;
    inventory_item_id: number;
    quantity_rule: {
        min: number;
        max: number | null;
        increment: number;
    };
    requires_shipping: boolean;
}

export interface ShopifyOption {
    id: number;
    product_id: number;
    name: string;
    position: number;
    values: string[];
}

export interface ShopifyImage {
    id: number;
    product_id: number;
    position: number;
    created_at: string;
    updated_at: string;
    alt: string | null;
    width: number;
    height: number;
    src: string;
    variant_ids: number[];
    admin_graphql_api_id: string;
}

// Helper to extract values from tags
const getTagValue = (tags: string[], prefix: string): string | null => {
    const tag = tags.find(t => t.startsWith(prefix));
    return tag ? tag.replace(prefix, '').trim() : null;
};

// Helper to deduce type/species
const getSpecies = (tags: string[]): 'Indica' | 'Sativa' | 'Hybrid' => {
    const species = getTagValue(tags, 'species::');
    if (species) {
        if (species.toLowerCase().includes('indica')) return 'Indica';
        if (species.toLowerCase().includes('sativa')) return 'Sativa';
        if (species.toLowerCase().includes('hybrid') || species.toLowerCase().includes('blend')) return 'Hybrid';
    }
    return 'Hybrid'; // Default
};

// Helper to deduce category
const getCategory = (tags: string[], productType: string): string => {
    const subcategory = getTagValue(tags, 'subcategory::');
    const className = getTagValue(tags, 'class::');

    if (subcategory) {
        const subLower = subcategory.toLowerCase();
        if (subLower.includes('flower')) return 'Flower';
        if (subLower.includes('pre-roll')) return 'Pre-Rolls';
        if (subLower.includes('edible') || subLower.includes('beverage') || subLower.includes('ingestible')) return 'Edibles';
        if (subLower.includes('inhalable')) {
            if (className?.toLowerCase().includes('cartridge') || className?.toLowerCase().includes('vape')) return 'Vapes';
            return 'Concentrates';
        }
    }

    if (productType.toLowerCase().includes('flower')) return 'Flower';
    if (productType.toLowerCase().includes('accessories') || productType.toLowerCase().includes('equipment')) return 'Accessories';

    return subcategory || productType || 'Other';
};

export const mapShopifyProduct = (shopifyProduct: ShopifyProduct): Product => {
    const variant = shopifyProduct.variants[0];
    const image = shopifyProduct.images && shopifyProduct.images.length > 0 ? shopifyProduct.images[0].src : '';

    // Extract THC and CBD from tags if possible
    const thc = getTagValue(shopifyProduct.tags, 'thc_content::') || "TBD";
    const cbd = getTagValue(shopifyProduct.tags, 'cbd_content::') || "TBD";

    return {
        id: shopifyProduct.id.toString(),
        name: shopifyProduct.title,
        brand: shopifyProduct.vendor,
        category: getCategory(shopifyProduct.tags, shopifyProduct.product_type),
        type: getSpecies(shopifyProduct.tags),
        format: getTagValue(shopifyProduct.tags, 'subcategory::') || shopifyProduct.product_type,
        weight: variant.title !== 'Default Title' ? variant.title : (variant.grams + 'g'),
        price: parseFloat(variant.price),
        thc: thc,
        cbd: cbd,
        description: shopifyProduct.body_html,
        image: image,
        terpenes: [],
        sku: variant.sku,
        lineage: '',
    };
};
