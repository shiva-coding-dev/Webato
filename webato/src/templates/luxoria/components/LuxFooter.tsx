import { Facebook, Instagram, Twitter } from "lucide-react";

export function LuxFooter() {
    return (
        <footer className="bg-blue-900 text-white pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-12 border-b border-blue-800 pb-12 mb-12">
                    {/* Brand */}
                    <div>
                        <h2 className="font-serif text-3xl font-bold mb-6">Delight Hotels</h2>
                        <p className="text-blue-200 font-light leading-relaxed max-w-sm mb-6">
                            A distinctive collection of luxury hotels in the world's most desired destinations.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center hover:bg-yellow-500 transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center hover:bg-yellow-500 transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center hover:bg-yellow-500 transition-colors">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 uppercase tracking-widest text-yellow-500">Quick Links</h3>
                        <ul className="space-y-4 text-blue-200 font-light">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Our Rooms</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Dining & Bar</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Spa & Wellness</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 uppercase tracking-widest text-yellow-500">Contact Us</h3>
                        <ul className="space-y-4 text-blue-200 font-light">
                            <li>123 Luxury Avenue, Paradise City</li>
                            <li>contact@delighthotels.com</li>
                            <li>+1 (555) 123-4567</li>
                        </ul>
                        <div className="mt-8">
                            <h4 className="font-bold mb-2">Subscribe to our newsletter</h4>
                            <div className="flex">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="bg-blue-800 border-none px-4 py-3 w-full text-white placeholder-blue-400 focus:ring-1 focus:ring-yellow-500 outline-none"
                                />
                                <button className="bg-yellow-500 px-6 py-3 font-bold uppercase tracking-widest text-xs hover:bg-yellow-600 transition-colors">
                                    Send
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center text-blue-400 text-sm font-light">
                    &copy; 2026 Delight Hotels. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
