import AboutHero from '@/components/Pages/About/AboutHero';
import OurRoots from '@/components/Pages/About/OurRoots';
import Sourcing from '@/components/Pages/About/Sourcing';
import OfficialSeal from '@/components/Pages/About/OfficialSeal';

export default function About() {
    return (
        <main className="bg-background-light">
            <AboutHero />
            <OurRoots />
            <Sourcing />
            <OfficialSeal />
        </main>
    );
}
