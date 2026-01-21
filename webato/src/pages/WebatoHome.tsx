import { Hero } from "@/components/Hero"
import { ComingSoon } from "@/components/ComingSoon"
import { Footer } from "@/components/Footer"
import { Methodology } from "@/components/Methodology"
import { BrandCarousel } from "@/components/BrandCarousel"
import { Businesses } from "@/components/Businesses"
import { Navbar } from "@/components/Navbar"
import { SearchBar } from "@/components/SearchBar"

const logos = [
    { id: 1, name: "CSB Bihta", src: "https://placehold.co/200x80/transparent/black?text=CSB+Bihta", link: "https://csbbihta.vercel.app" },
];

export function WebatoHome() {
    return (
        <div className="min-h-screen bg-white relative">
            <div className="absolute inset-0 z-0 pointer-events-none fixed">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M90 0 L0 20 L15 100 L100 0 Z" fill="rgba(0,0,0,0.02)" />
                    <line x1="90" y1="0" x2="0" y2="20" stroke="rgba(0,0,0,0.05)" strokeWidth="0.2" />
                    <line x1="90" y1="0" x2="15" y2="100" stroke="rgba(0,0,0,0.05)" strokeWidth="0.2" />
                </svg>
            </div>

            <div className="relative z-10">
                <Navbar />
                <div className="pt-24">
                    <Hero />
                </div>
                <SearchBar />
                <Businesses />
                <ComingSoon />
                <Methodology />
                <BrandCarousel logos={logos} columns={1} />
                <Footer />
            </div>
        </div>
    )
}
