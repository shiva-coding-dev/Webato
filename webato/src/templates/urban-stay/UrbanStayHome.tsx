import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Wifi, Coffee, MapPin, Star, Menu, X } from 'lucide-react';
import { Button } from "@/components/ui/button";

const UrbanStayHome = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="font-sans text-gray-900 bg-white">
            {/* Navigation */}
            <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <div className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                        URBAN<span className="text-blue-600">STAY</span>.
                    </div>

                    {/* Desktop Menu */}
                    <div className={`hidden md:flex items-center space-x-8 ${isScrolled ? 'text-gray-700' : 'text-white/90'}`}>
                        <a href="#" className="hover:text-blue-500 transition-colors">Locations</a>
                        <a href="#" className="hover:text-blue-500 transition-colors">Rooms</a>
                        <a href="#" className="hover:text-blue-500 transition-colors">Coworking</a>
                        <Button
                            className={`${isScrolled ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-white text-gray-900 hover:bg-gray-100'} rounded-full px-6`}
                        >
                            Book Now
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={isScrolled ? 'text-gray-900' : 'text-white'}>
                            {isMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
                    >
                        <div className="flex flex-col space-y-6 text-2xl font-semibold text-gray-900">
                            <a href="#" onClick={() => setIsMenuOpen(false)}>Locations</a>
                            <a href="#" onClick={() => setIsMenuOpen(false)}>Rooms</a>
                            <a href="#" onClick={() => setIsMenuOpen(false)}>Coworking</a>
                            <a href="#" onClick={() => setIsMenuOpen(false)}>Contact</a>
                            <Button className="w-full bg-blue-600 text-white py-6 text-lg">Book Your Stay</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80"
                        alt="Urban City"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center text-white mt-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            Live the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">City</span> Pulse.
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
                            Modern aesthetics meet urban convenience. Experience the heart of the city in style.
                        </p>
                    </motion.div>

                    {/* Booking Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="bg-white/10 backdrop-blur-lg border border-white/20 p-2 md:p-4 rounded-2xl max-w-4xl mx-auto flex flex-col md:flex-row gap-4 shadow-2xl"
                    >
                        <div className="flex-1 bg-white/10 rounded-xl px-4 py-3 text-left hover:bg-white/20 transition-colors cursor-pointer">
                            <p className="text-xs text-blue-200 uppercase tracking-widest font-semibold">Location</p>
                            <p className="text-lg font-medium">New York, NY</p>
                        </div>
                        <div className="flex-1 bg-white/10 rounded-xl px-4 py-3 text-left hover:bg-white/20 transition-colors cursor-pointer">
                            <p className="text-xs text-blue-200 uppercase tracking-widest font-semibold">Check In</p>
                            <p className="text-lg font-medium">Today</p>
                        </div>
                        <div className="flex-1 bg-white/10 rounded-xl px-4 py-3 text-left hover:bg-white/20 transition-colors cursor-pointer">
                            <p className="text-xs text-blue-200 uppercase tracking-widest font-semibold">Guests</p>
                            <p className="text-lg font-medium">2 Adults</p>
                        </div>
                        <Button className="h-auto bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 text-lg font-semibold shadow-lg shadow-blue-600/30">
                            Search
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* Modern Rooms Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-16">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Curated Spaces</h2>
                            <p className="text-gray-500 text-lg">Designed for comfort, productivity, and style.</p>
                        </div>
                        <Button variant="outline" className="hidden md:flex border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-colors">
                            View All Rooms <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Urban Studio", price: "$189", img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1548&q=80", tag: "POPULAR" },
                            { title: "City View Suite", price: "$249", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80", tag: "BEST VIEW" },
                            { title: "The Penthouse", price: "$599", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1560&q=80", tag: "LUXURY" }
                        ].map((room, idx) => (
                            <motion.div
                                key={idx}
                                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                                whileHover={{ y: -5 }}
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider z-10">
                                        {room.tag}
                                    </span>
                                    <img src={room.img} alt={room.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-2">{room.title}</h3>
                                    <div className="flex justify-between items-center text-gray-500">
                                        <span className="flex items-center gap-1"><Wifi className="w-4 h-4" /> Free Wifi</span>
                                        <span className="text-blue-600 font-bold text-lg">{room.price}<span className="text-gray-400 text-sm font-normal">/night</span></span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Amenities / Lifestyle */}
            <section className="py-24 bg-gray-900 text-white">
                <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <span className="text-blue-500 font-semibold tracking-widest uppercase mb-4 block">Lifestyle</span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Work, Relax, and <br />Everything in Between.</h2>
                        <div className="space-y-6">
                            {[
                                { icon: Coffee, title: "Co-working Lounge", desc: "High-speed fiber internet and premium coffee." },
                                { icon: Wifi, title: "Smart Connectivity", desc: "Keyless entry and smart room controls." },
                                { icon: Star, title: "Rooftop Oasis", desc: "Cocktails with a panoramic city view." }
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-blue-400 flex-shrink-0">
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                                        <p className="text-gray-400">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-blue-600/20 rounded-3xl blur-2xl" />
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80"
                            alt="Lifestyle"
                            className="relative rounded-3xl shadow-2xl"
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-white py-16 border-t border-gray-800">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-12">
                        <div>
                            <div className="text-2xl font-bold tracking-tighter mb-6">
                                URBAN<span className="text-blue-600">STAY</span>.
                            </div>
                            <p className="text-gray-500">
                                Redefining the modern hotel experience for the digital nomad and urban explorer.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold mb-6">Explore</h4>
                            <ul className="space-y-3 text-gray-500">
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Locations</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Our Story</a></li>
                                <li><a href="#" className="hover:text-blue-500 transition-colors">Careers</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold mb-6">Contact</h4>
                            <ul className="space-y-3 text-gray-500">
                                <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 123 Urban Ave, NY</li>
                                <li>hello@urbanstay.com</li>
                                <li>+1 (555) 123-4567</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
                            <div className="flex gap-2">
                                <input type="email" placeholder="Email address" className="bg-gray-900 border-none rounded-lg px-4 py-2 w-full focus:ring-1 focus:ring-blue-600" />
                                <Button className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg">
                                    <ArrowRight className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-600">
                        &copy; 2024 Urban Stay. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default UrbanStayHome;
