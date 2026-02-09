import CategoriesHero from '@/components/Pages/Categories/CategoriesHero';
import CategoryBoard from '@/components/Pages/Categories/CategoryBoard';

export default function Categories() {
    return (
        <main className="flex-grow">
            <CategoriesHero />
            <CategoryBoard />
        </main>
    );
}
