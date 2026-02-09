import JournalHero from '@/components/Pages/Journal/JournalHero';
import JournalList from '@/components/Pages/Journal/JournalList';

export default function Journal() {
    return (
        <main className="bg-background-light">
            <JournalHero />
            <JournalList />
        </main>
    );
}
