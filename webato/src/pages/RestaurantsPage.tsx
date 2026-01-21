import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TemplateDeck } from "@/components/TemplateDeck";


export function RestaurantsPage() {
    return (
        <div className="min-h-screen bg-white relative">
            {/* Re-use the geometric background or keep it simple white for now, but consistency is key */}
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M90 0 L0 20 L15 100 L100 0 Z" fill="rgba(0,0,0,0.02)" />
                    <line x1="90" y1="0" x2="0" y2="20" stroke="rgba(0,0,0,0.05)" strokeWidth="0.2" />
                    <line x1="90" y1="0" x2="15" y2="100" stroke="rgba(0,0,0,0.05)" strokeWidth="0.2" />
                </svg>
            </div>

            <div className="relative z-10 font-sans">
                <Navbar />
                <div className="pt-24">
                    <div className="container mx-auto px-4 py-8 text-center">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight" style={{ transform: "scaleY(1.1)" }}>Restaurant Templates</h1>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                            Explore our collection of premium, conversion-optimized restaurant websites.
                        </p>
                    </div>
                    <TemplateDeck />
                </div>
                <Footer />
            </div>
        </div>
    );
}
