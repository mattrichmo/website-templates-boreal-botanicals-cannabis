import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background-light flex items-center justify-center p-4">
            <div className="max-w-md w-full text-center">
                <div className="inline-block px-3 py-1 mb-6 border border-primary text-primary font-display font-bold uppercase tracking-[0.2em] text-xs">
                    Signal Lost
                </div>
                <h1 className="font-display font-bold text-6xl sm:text-8xl text-secondary uppercase leading-none tracking-tighter mb-4 text-shadow-lg">
                    404
                </h1>
                <h2 className="font-display font-bold text-2xl uppercase text-secondary mb-6">
                    Out of Range
                </h2>
                <p className="font-body text-lg text-secondary/70 mb-10 leading-relaxed">
                    The trail you are following has gone cold. This sector has not been mapped or does not exist.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/" className="px-8 py-3 bg-primary text-white font-display font-bold uppercase tracking-widest hover:bg-orange-700 transition-colors shadow-lg">
                        Return to Base
                    </Link>
                    <Link href="/shop" className="px-8 py-3 border-2 border-secondary text-secondary font-display font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-colors">
                        Check Provisions
                    </Link>
                </div>
                <div className="mt-12 opacity-50">
                    <span className="material-icons text-4xl text-secondary">compass_calibration</span>
                </div>
            </div>
        </div>
    );
}
