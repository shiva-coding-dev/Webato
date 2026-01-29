import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LuxNavbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-blue-900 shadow-md py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center text-white">
                <a href="#" className="font-serif text-2xl md:text-3xl font-bold tracking-wider hover:text-blue-100 transition-colors">
                    Delight Hotels
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <a href="#" className="text-sm uppercase tracking-widest hover:text-blue-200 transition-colors">Home</a>
                    <a href="#rooms" className="text-sm uppercase tracking-widest hover:text-blue-200 transition-colors">Rooms</a>
                    <a href="#facilities" className="text-sm uppercase tracking-widest hover:text-blue-200 transition-colors">Facilities</a>
                    <a href="#contact" className="text-sm uppercase tracking-widest hover:text-blue-200 transition-colors">Contact</a>
                </div>

                <div className="hidden md:block">
                    <Button className="bg-yellow-500 hover:bg-yellow-600 text-white rounded-none px-8 py-6 text-xs font-bold tracking-widest uppercase">
                        Book Now
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden">
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white">
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-blue-900 absolute top-full left-0 right-0 p-6 flex flex-col space-y-4 shadow-xl">
                    <a href="#" className="text-white uppercase tracking-widest text-sm text-center">Home</a>
                    <a href="#rooms" className="text-white uppercase tracking-widest text-sm text-center">Rooms</a>
                    <a href="#facilities" className="text-white uppercase tracking-widest text-sm text-center">Facilities</a>
                    <a href="#contact" className="text-white uppercase tracking-widest text-sm text-center">Contact</a>
                    <Button className="bg-yellow-500 hover:bg-yellow-600 text-white w-full rounded-none">
                        Book Now
                    </Button>
                </div>
            )}
        </nav>
    );
}
