import ContactHero from '@/components/Pages/Contact/ContactHero';
import ContactForm from '@/components/Pages/Contact/ContactForm';

export default function Contact() {
    return (
        <main className="relative bg-background-dark text-white overflow-hidden">
            <div className="absolute inset-0 topographic-bg opacity-30 pointer-events-none z-0"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 min-h-screen">
                <ContactHero />
                <ContactForm />
            </div>
        </main>
    );
}
